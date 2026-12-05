/**
 * TASK-0571: Hostinger cron entry for news writing runs (replaces the GitHub `news-ingest.yml` 05:00/14:00 UTC
 * schedule, which started 7–9 h late and skipped runs). hPanel → Cron Jobs → Node.js, EVERY HOUR (`0 * * * *`):
 *   node --env-file=<site>/hbuilds/config/.env <site>/hbuilds/current/nodejs/scripts/cron/news-synthesize.mjs
 * The script itself decides whether this hour is a writing slot (09, 13, 18 Baku time), so the server's
 * timezone does not matter. CRON_SECRET comes from the site env. No dependencies (global fetch).
 * One slot = up to MAX_CALLS calls of /api/cron/news-synthesize (each ≤ ~50 s of work) while it answers
 * `more: true`. Exit 1 on failure so the cron output shows it.
 * TASK-0572: the first live slot (05.12 18:00) wrote 4 drafts and its output was lost (hPanel shows only the
 * latest run). Every line now also goes to a log file (NEWS_CRON_LOG, default ~/logs/news-synthesize.log,
 * cut to its last half past 512 KB). A gateway error (502/503/504) means the proxy gave up, not the work:
 * the server keeps drafting, so the script waits and calls again instead of ending the slot.
 */
import { appendFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

const SLOTS = [9, 13, 18];
const MAX_CALLS = 4;
const GATEWAY = new Set([502, 503, 504]);
const LOG_MAX_BYTES = 512 * 1024;
const GATEWAY_WAIT_MS = Number(process.env.NEWS_CRON_GATEWAY_WAIT_MS) || 60_000;
const logFile = process.env.NEWS_CRON_LOG || join(homedir(), 'logs', 'news-synthesize.log');

function log(line, stream = process.stdout) {
  stream.write(`${line}\n`);
  try {
    mkdirSync(dirname(logFile), { recursive: true });
    try {
      if (statSync(logFile).size > LOG_MAX_BYTES) {
        const text = readFileSync(logFile, 'utf8');
        writeFileSync(logFile, text.slice(text.indexOf('\n', text.length / 2) + 1));
      }
    } catch { /* no log yet */ }
    appendFileSync(logFile, `${line}\n`);
  } catch { /* logging must never stop the run */ }
}

const secret = process.env.CRON_SECRET;
const base = process.env.CRON_BASE_URL || 'https://dkagency.com.tr';
const bakuHour = (new Date().getUTCHours() + 4) % 24;
const forced = process.argv.includes('--now');
if (!forced && !SLOTS.includes(bakuHour)) process.exit(0);
if (!secret) {
  log(`${new Date().toISOString()} news-synthesize cron: CRON_SECRET missing`, process.stderr);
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
    log(`${new Date().toISOString()} slot ${slot} call ${call}: ${res.status} ${body.slice(0, 600)}`);
    if (GATEWAY.has(res.status)) {
      if (call === MAX_CALLS) { failed = true; break; }
      // The server may still be drafting this call; give it time before the next one shares the slot cap.
      await new Promise((resolve) => setTimeout(resolve, GATEWAY_WAIT_MS));
      continue;
    }
    if (!res.ok) { failed = true; break; }
    let more = false;
    try { more = JSON.parse(body).more === true; } catch { /* not JSON */ }
    if (!more) break;
  } catch (err) {
    log(`${new Date().toISOString()} slot ${slot} call ${call}: news-synthesize cron: ${err instanceof Error ? err.message : String(err)}`, process.stderr);
    failed = true;
    break;
  }
}
log(`${new Date().toISOString()} slot ${slot} done${failed ? ' (failed)' : ''}`);
process.exit(failed ? 1 : 0);
