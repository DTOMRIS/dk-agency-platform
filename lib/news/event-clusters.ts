/**
 * @file lib/news/event-clusters.ts
 * @purpose TASK-0571 (Doğan 05.12.2026: «haberler yavaşladı … bunlar akıllanacaktı»). Word-based grouping
 *          (story-dedupe / story-policy) misses the same event told in other words or another language:
 *          the La Quzu restaurant fire reached the owner as 4 drafts in one run (3 rejected «🔁 Təkrar»),
 *          the 47 wedding-hall inspections as 7 signals. Before any draft is written, one DeepSeek call reads
 *          the candidate titles of this run (all languages) and names the clusters that are ONE concrete
 *          event; each cluster becomes one draft (the other reports are listed as extra sources).
 *          Repeats of events the owner already saw stay with the editor pass + AZ-title backstop
 *          (owner-feedback.ts) — a title-only «already seen» check dropped too many approved stories.
 *          Fail-open: on any error the groups stay as they were.
 */

import { callDeepSeek } from './editorial';
import type { Signal } from './story-policy';

/** Groups sent to the model per run (60 open candidates + 30 handled events; titles only, ~40 tokens each). */
export const CLUSTER_CANDIDATES = 90;
/** Two reports of one event are published close together; never merge across a wider gap. */
const MAX_EVENT_GAP_MS = 3 * 86400_000;

export type EventCluster = { ids: number[]; event: string };

const SYSTEM = `Sən xəbər redaktorusan. Sənə xəbər başlıqları verilir (az, ru, en, tr dillərində), hər birinin əvvəlində id var (#123).

Tapşırıq: EYNİ KONKRET HADİSƏNİ bildirən başlıqları qrupla.
Eyni hadisə = eyni konkret obyekt (eyni restoran/otel/şirkət/qurum/şəxs/şəhər) + eyni baş vermiş iş (eyni yanğın, eyni yoxlama, eyni seminar, eyni hesabat rəqəmi, eyni təyinat). Fərq yalnız mənbədə, dildə və ya sözlərdədir.

Eyni hadisə DEYİL:
- eyni mövzu, amma fərqli obyekt (iki fərqli otel, iki fərqli ölkədə təqdimat, iki fərqli şirkət);
- eyni ölkənin turizmi haqqında fərqli xəbərlər (Koreya ilə əlaqə ≠ Tokio roadshow ≠ sağlamlıq turizmi);
- hadisənin yeni mərhələsi (səbəb açıqlandı, məhkəmə qərarı, yeni rəqəm).

Hər qrup üçün hadisəni bir cümlə ilə adla — obyekti və işi konkret yaz (məs. "Bakıda La Quzu restoranında yanğın, 1 ölü"). Konkret obyekt adını yaza bilmirsənsə, o qrupu YARATMA.
Şübhə varsa birləşdirmə. Tək başlıqları yazma.

Yalnız JSON qaytar:
{"clusters": [{"event": "…", "ids": [123, 456]}]}
Heç nə yoxdursa: {"clusters": []}`;

function line(s: Signal): string {
  const day = s.publishedAt ? new Date(s.publishedAt).toISOString().slice(0, 10) : '?';
  return `#${s.id} [${day}] ${s.title.replace(/\s+/g, ' ').slice(0, 160)}`;
}

/** Parse and sanity-check the model answer: known ids only, each id in at most one cluster. */
export function parseClusters(
  json: Record<string, unknown>,
  knownIds: Set<number>
): EventCluster[] {
  const clusters: EventCluster[] = [];
  const used = new Set<number>();
  for (const raw of Array.isArray(json.clusters) ? json.clusters : []) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as { ids?: unknown; event?: unknown };
    const event = typeof item.event === 'string' ? item.event.trim() : '';
    if (event.length < 8) continue;
    const ids = [...new Set((Array.isArray(item.ids) ? item.ids : []).map(Number))].filter(
      (id) => knownIds.has(id) && !used.has(id)
    );
    if (ids.length < 2) continue;
    ids.forEach((id) => used.add(id));
    clusters.push({ ids, event });
  }
  return clusters;
}

/**
 * Merge each cluster into its earliest group in run order (the run order is the synthesis priority),
 * skipping members published more than MAX_EVENT_GAP_MS apart. Pure — unit tested.
 */
export function applyClusters(
  groups: Signal[][],
  clusters: EventCluster[]
): { groups: Signal[][]; merged: number } {
  const indexOf = new Map<number, number>();
  groups.forEach((g, i) => indexOf.set(g[0].id, i));
  const time = (g: Signal[]) => {
    const t = g
      .map((s) => (s.publishedAt ? +new Date(s.publishedAt) : NaN))
      .filter(Number.isFinite);
    return t.length ? { min: Math.min(...t), max: Math.max(...t) } : null;
  };
  const result = groups.map((g) => [...g]);
  const drop = new Set<number>();
  let merged = 0;
  for (const cluster of clusters) {
    const idx = cluster.ids
      .map((id) => indexOf.get(id))
      .filter((i): i is number => i !== undefined && !drop.has(i))
      .sort((a, b) => a - b);
    const [first, ...rest] = idx;
    if (first === undefined) continue;
    for (const i of rest) {
      const a = time(result[first]);
      const b = time(result[i]);
      if (a && b && Math.max(a.max, b.max) - Math.min(a.min, b.min) > MAX_EVENT_GAP_MS) continue;
      result[first].push(...result[i]);
      drop.add(i);
      merged += 1;
    }
  }
  return { groups: result.filter((_, i) => !drop.has(i)), merged };
}

/**
 * One DeepSeek call over the first CLUSTER_CANDIDATES groups (their lead title). Groups after that window
 * are returned untouched. Never throws.
 */
export async function mergeSameEvents(
  groups: Signal[][],
  apiKey: string
): Promise<{ groups: Signal[][]; merged: number; clusters: EventCluster[]; error?: string }> {
  const window = groups.slice(0, CLUSTER_CANDIDATES);
  if (window.length < 2) return { groups, merged: 0, clusters: [] };
  const res = await callDeepSeek(apiKey, SYSTEM, window.map((g) => line(g[0])).join('\n'), 1200, 0);
  if (!res.ok) return { groups, merged: 0, clusters: [], error: res.error };
  const clusters = parseClusters(res.json, new Set(window.map((g) => g[0].id)));
  const applied = applyClusters(window, clusters);
  return {
    groups: [...applied.groups, ...groups.slice(CLUSTER_CANDIDATES)],
    merged: applied.merged,
    clusters,
  };
}
