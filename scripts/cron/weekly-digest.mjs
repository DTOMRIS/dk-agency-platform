/**
 * TASK-0576: Hostinger cron entry for the weekly e-mail bulletin (owner 2026-12-06 «ekle»).
 * hPanel → Cron Jobs, custom, Monday 10:00 Baku (`0 10 * * 1`; the hPanel clock is Baku time):
 *   node --env-file=<site>/hbuilds/config/.env <site>/hbuilds/current/nodejs/scripts/cron/weekly-digest.mjs
 * Calls /api/cron/weekly-digest once with CRON_SECRET. The script refuses to run on any other weekday
 * (a mis-set schedule must not mail subscribers every day); `--now` overrides for a manual test.
 * Output also goes to ~/logs/weekly-digest.log (hPanel keeps only the latest run).
 */
import { appendFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';

const logFile = process.env.DIGEST_CRON_LOG || join(homedir(), 'logs', 'weekly-digest.log');
function log(line, stream = process.stdout) {
  stream.write(`${line}\n`);
  try {
    mkdirSync(dirname(logFile), { recursive: true });
    appendFileSync(logFile, `${line}\n`);
  } catch { /* logging must never stop the run */ }
}

const bakuDay = new Date(Date.now() + 4 * 3600_000).getUTCDay(); // 1 = Monday
if (bakuDay !== 1 && !process.argv.includes('--now')) process.exit(0);
const secret = process.env.CRON_SECRET;
if (!secret) {
  log(`${new Date().toISOString()} weekly-digest cron: CRON_SECRET missing`, process.stderr);
  process.exit(1);
}
const base = process.env.CRON_BASE_URL || 'https://dkagency.com.tr';
try {
  const res = await fetch(`${base}/api/cron/weekly-digest`, {
    headers: { Authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(120_000),
  });
  const body = await res.text();
  log(`${new Date().toISOString()} weekly-digest: ${res.status} ${body.slice(0, 400)}`);
  process.exit(res.ok ? 0 : 1);
} catch (err) {
  log(`${new Date().toISOString()} weekly-digest cron: ${err instanceof Error ? err.message : String(err)}`, process.stderr);
  process.exit(1);
}
