/**
 * TASK-0571: Hostinger cron entry for news writing runs (replaces the GitHub `news-ingest.yml` 05:00/14:00 UTC
 * schedule, which started 7–9 h late and skipped runs). hPanel → Cron Jobs → Node.js, EVERY HOUR (`0 * * * *`):
 *   node --env-file=<site>/hbuilds/config/.env <site>/hbuilds/current/nodejs/scripts/cron/news-synthesize.mjs
 * The script itself decides whether this hour is a writing slot (09, 13, 18 Baku time), so the server's
 * timezone does not matter. CRON_SECRET comes from the site env. No dependencies (global fetch).
 * One slot = up to MAX_CALLS calls of /api/cron/news-synthesize (each ≤ ~90 s of work) while it answers
 * `more: true`. Exit 1 on failure so the cron output shows it.
 */
const SLOTS = [9, 13, 18];
const MAX_CALLS = 4;

const secret = process.env.CRON_SECRET;
const base = process.env.CRON_BASE_URL || 'https://dkagency.com.tr';
const bakuHour = (new Date().getUTCHours() + 4) % 24;
const forced = process.argv.includes('--now');
if (!forced && !SLOTS.includes(bakuHour)) process.exit(0);
if (!secret) {
  process.stderr.write('news-synthesize cron: CRON_SECRET missing\n');
  process.exit(1);
}
const slot = String(bakuHour).padStart(2, '0');
let failed = false;
for (let call = 1; call <= MAX_CALLS; call += 1) {
  try {
    const res = await fetch(`${base}/api/cron/news-synthesize?slot=${slot}`, {
      headers: { Authorization: `Bearer ${secret}` },
      signal: AbortSignal.timeout(200_000),
    });
    const body = await res.text();
    process.stdout.write(`${new Date().toISOString()} slot ${slot} call ${call}: ${res.status} ${body.slice(0, 600)}\n`);
    if (!res.ok) { failed = true; break; }
    let more = false;
    try { more = JSON.parse(body).more === true; } catch { /* not JSON */ }
    if (!more) break;
  } catch (err) {
    process.stderr.write(`news-synthesize cron: ${err instanceof Error ? err.message : String(err)}\n`);
    failed = true;
    break;
  }
}
process.exit(failed ? 1 : 0);
