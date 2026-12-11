/** Read-only news health snapshot. Run with the configured environment; never invokes a cron or sends messages. */
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  process.stderr.write('DATABASE_URL is required.\n');
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL, { fetchOptions: { signal: AbortSignal.timeout(20_000) } });
const queries = {
  recordsCreatedLast7Days: () => sql`SELECT status, origin, count(*)::int AS count, max(created_at) AS latest_created_at
    FROM news_articles WHERE created_at >= now() - interval '7 days' GROUP BY status, origin ORDER BY origin, status`,
  writingSlots: () => sql`SELECT day::text AS baku_day, run_key, count(*)::int AS drafts, min(created_at) AS first_at, max(created_at) AS last_at
    FROM news_pipeline_budget WHERE day >= current_date - 7 GROUP BY day,run_key ORDER BY day DESC,run_key`,
  deliveryStates: () => sql`SELECT state, count(*)::int AS count, max(updated_at) AS latest_updated_at
    FROM news_approval_delivery GROUP BY state ORDER BY state`,
  reviewQueue: () => sql`SELECT count(*)::int AS awaiting_decision,
    count(*) FILTER (WHERE a.created_at >= now() - interval '7 days')::int AS created_last_7_days,
    count(*) FILTER (WHERE a.created_at < now() - interval '30 days')::int AS older_than_30_days,
    count(*) FILTER (WHERE d.article_id IS NULL)::int AS without_delivery_record
    FROM news_articles a LEFT JOIN news_approval_delivery d ON d.article_id=a.id
    WHERE a.status='translated' AND a.origin='synthesized'`,
  franchiseCreatedLast7Days: () => sql`SELECT status, count(*)::int AS count FROM news_articles
    WHERE created_at >= now() - interval '7 days'
      AND concat_ws(' ',title,title_az,summary,summary_az) ~* '(franchis|françayz|francayz|франшиз|франчайз)'
    GROUP BY status ORDER BY status`,
  editorialExclusionsLast7Days: () => sql`SELECT count(*)::int AS unpublishable FROM news_articles
    WHERE created_at >= now() - interval '7 days' AND origin='synthesized' AND status='fetched'
      AND seo_description LIKE '[unpublishable]%'`,
};
const results = await Promise.all(Object.entries(queries).map(async ([name, query]) => {
  try { return [name, { ok: true, rows: await query() }]; }
  catch { return [name, { ok: false, error: 'Read-only query failed; check database connectivity and migrations.' }]; }
}));
process.stdout.write(`${JSON.stringify({ checkedAt: new Date().toISOString(), window: 'last 7 days (current record states; not an approval-event log)', ...Object.fromEntries(results) }, null, 2)}\n`);
if (results.some(([, result]) => !result.ok)) process.exitCode = 1;
