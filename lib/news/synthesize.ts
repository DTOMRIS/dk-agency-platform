/** TASK-0553: select events before AI; bounded synthesis and durable owner delivery. */
import { randomUUID } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { newsArticles } from '@/lib/db/schema';
import { slugifyAz } from '@/lib/utils/slugify-az';
import { draftNewsArticle } from './editorial';
import { conflictingSignals, groupSignals, orderForSynthesis, preferredSignal, SOURCE_DAILY_CAP, type Signal } from './story-policy';
import { deliverPendingApprovals, queueApproval, recentSignals, reserveSynthesis, todaySourceCounts } from './pipeline-state';
import { MAX_AI_ATTEMPTS_PER_RUN, RUN_SYNTHESIS_CAP } from './pipeline-sql';
import { isRegulationTopic, scoreNewsItem } from './scoring-config';
import { loadDecisionContext } from './owner-feedback';
import { mergeSameEvents } from './event-clusters';

export interface SynthesizeResult {
  synthesized: number; skipped: number; unpublishable: number;
  /** TASK-0571: reports folded into another report of the same event before drafting. */
  mergedReports: number;
  /** TASK-0571: the run stopped on its time/attempt budget with work left — the caller may call again. */
  more: boolean;
  /** System failures (DB, API key, Telegram delivery): the run must go red. */
  errors: string[];
  /** TASK-0563: one article the AI could not draft (forbidden word, bad JSON). The rest still ship. */
  warnings: string[];
}

export interface SynthesizeOptions {
  /** TASK-0571: stop starting new AI attempts after this many ms (HTTP-triggered runs on the web server). */
  timeBudgetMs?: number;
  /** AI attempts in this call (default MAX_AI_ATTEMPTS_PER_RUN). */
  maxAttempts?: number;
}

/** TASK-0571: recently handled events (drafted/approved) shown to the clusterer so a new report of one is skipped. */
const HANDLED_CONTEXT = 30;
/** Open candidates (best first) the clusterer sees; a run drafts at most RUN_SYNTHESIS_CAP of them. */
const OPEN_CANDIDATES = 60;
const ELIGIBLE_ORIGINS = ['rss', 'newsdata'];

function isEligible(x: Signal): boolean {
  return ELIGIBLE_ORIGINS.includes(x.origin) && x.status === 'fetched' && !x.contentAz && Boolean(x.publishedAt)
    && +x.publishedAt! >= Date.now() - 14 * 86400_000 && +x.publishedAt! <= Date.now() + 3600_000;
}

function isHandled(group: Signal[]): boolean {
  return group.some((x) => x.status === 'approved' || x.origin === 'synthesized');
}

export async function synthesizeFetchedNews(
  limit = RUN_SYNTHESIS_CAP,
  runKey: string = randomUUID(),
  options: SynthesizeOptions = {},
): Promise<SynthesizeResult> {
  const started = Date.now();
  const result: SynthesizeResult = {
    synthesized: 0, skipped: 0, unpublishable: 0, mergedReports: 0, more: false, errors: [], warnings: [],
  };
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!db || !apiKey) {
    result.errors.push(!db ? 'Database not available' : 'DEEPSEEK_API_KEY not set');
    return result;
  }
  // Missing migration must fail before an AI request. Historical queue is never backfilled.
  const delivery = await deliverPendingApprovals();
  result.errors.push(...delivery.errors);
  // TASK-0573: score with today's vocabulary too — signals stored before a scoring change keep their old score
  // in the DB, so a waiting story (Michelin Türkiye, 03.12) would never move up. The DB is not rewritten.
  const signals = (await recentSignals()).map((x) => ({
    ...x, relevanceScore: Math.max(x.relevanceScore ?? 0, scoreNewsItem(x.title, x.summary ?? '', x.externalUrl)),
  }));
  const ordered = orderForSynthesis(groupSignals(signals), isRegulationTopic);
  // TASK-0571: one AI pass folds reports of the same concrete event (other words / other language) into one
  // group before drafting. Open candidates come first; recently handled events follow as context, so a new
  // report of an event already drafted or published lands in that group and is skipped below.
  const open = ordered.filter((g) => !isHandled(g) && g.some(isEligible));
  const handled = ordered.filter(isHandled)
    .filter((g) => g.some((x) => x.publishedAt && +x.publishedAt >= Date.now() - 3 * 86400_000))
    .slice(0, HANDLED_CONTEXT);
  const head = [...open.slice(0, OPEN_CANDIDATES), ...handled];
  const clustered = await mergeSameEvents(head, apiKey);
  if (clustered.error) result.warnings.push(`[clusters] ${clustered.error}`);
  result.mergedReports = clustered.merged;
  const groups = [...clustered.groups, ...open.slice(OPEN_CANDIDATES)];
  const perSource = await todaySourceCounts();
  // TASK-0561: the owner's last decisions + titles he already saw this week steer the editor pass.
  const decisions = await loadDecisionContext();
  // TASK-0566: the run cap counts drafts that reach the owner, not AI attempts. Since TASK-0561 the
  // editor pass rejects ~2/3 of title-only signals as unpublishable; when those spent the 15 slots, a
  // run delivered only 3–4 drafts (26–27.11). Budget slots are now reserved only for publishable drafts;
  // AI calls per run are bounded separately by MAX_AI_ATTEMPTS_PER_RUN.
  const cap = Math.min(RUN_SYNTHESIS_CAP, Math.max(0, limit));
  const maxAttempts = Math.min(MAX_AI_ATTEMPTS_PER_RUN, options.maxAttempts ?? MAX_AI_ATTEMPTS_PER_RUN);
  const outOfTime = () => options.timeBudgetMs !== undefined && Date.now() - started >= options.timeBudgetMs;
  let attempts = 0;
  let drafted = 0;
  let reviews = 0;
  for (const group of groups) {
    if (drafted >= cap) break;
    if (attempts >= maxAttempts || outOfTime()) { result.more = true; break; }
    const eligible = group.filter(isEligible);
    if (group.some((x) => group.some((y) => conflictingSignals(x, y)))) {
      if (reviews < 2) {
        const drafted = group.filter((x) => x.origin === 'synthesized');
        const review = preferredSignal(drafted.length ? drafted : group);
        const queued = await queueApproval(review.id, '⚠️ Mənbələr fərqli rəqəm və ya istiqamət bildirir. Paneldə yoxlayın.',
          group.filter((x) => x.id !== review.id).map((x) => x.externalUrl), true);
        if (queued) reviews++;
      }
      result.skipped++;
      continue;
    }
    if (!eligible.length || isHandled(group)) {
      result.skipped++;
      continue;
    }
    const article = preferredSignal(eligible);
    const source = article.author ?? '';
    if ((perSource.get(source) ?? 0) >= SOURCE_DAILY_CAP) { result.skipped++; continue; }
    const sourceUrls = group.filter((x) => x.id !== article.id).map((x) => x.externalUrl);
    attempts++;
    try {
      const outcome = await draftNewsArticle(article, apiKey, decisions);
      if (outcome.kind === 'error') { result.warnings.push(`${outcome.error} for article #${article.id}`); continue; }
      if (outcome.kind === 'unpublishable') {
        await db.update(newsArticles).set({ origin: 'synthesized', seoDescription: `[unpublishable] ${outcome.reason}`.slice(0, 160) })
          .where(eq(newsArticles.id, article.id));
        result.unpublishable++;
        continue;
      }
      // TASK-0566: reserve the day/run slot only now. A full day or run ends the loop; the draft is dropped
      // and the signal stays `fetched` for the next run.
      if (!await reserveSynthesis(article.id, runKey)) { result.skipped++; break; }
      drafted++;
      perSource.set(source, (perSource.get(source) ?? 0) + 1);
      // Queue before saving content; a crash cannot leave a completed draft without delivery state.
      await queueApproval(article.id, outcome.editorNote, sourceUrls);
      decisions.recentTitles.push(outcome.titleAz); // same-run repeats are caught too
      await db.update(newsArticles).set({ titleAz: outcome.titleAz,
        slug: `${slugifyAz(outcome.titleAz).slice(0, 80) || 'xeber'}-${article.id}`,
        contentAz: outcome.bodyAz, summaryAz: outcome.summaryAz, origin: 'synthesized', status: 'translated',
      }).where(eq(newsArticles.id, article.id));
      result.synthesized++;
    } catch (err) {
      result.warnings.push(`[synthesis] ${err instanceof Error ? err.message : 'Unknown error'} for article #${article.id}`);
    }
  }
  const after = await deliverPendingApprovals(RUN_SYNTHESIS_CAP - delivery.attempted);
  result.errors.push(...after.errors);
  return result;
}
