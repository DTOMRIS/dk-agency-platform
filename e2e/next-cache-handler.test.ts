/**
 * TASK-0592: the persistent data cache (lib/cache/next-cache-handler.cjs) with Next's real IncrementalCache.
 * Every step runs in a new Node process with its own build folder (`deploy-a`, `deploy-b`, …): Next's in-memory tag
 * manifest is empty each time, exactly like a Hostinger deploy / restart.
 * Run with: npx tsx e2e/next-cache-handler.test.ts — exits 0 on success, 1 on failure.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const worker = path.join(__dirname, 'fixtures', 'next-cache-worker.cjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dk-next-cache-test-'));
const cacheDir = path.join(tmp, 'dk-next-cache');

type Op =
  | { op: 'set'; key: string; tags: string[]; value: unknown }
  | { op: 'get'; key: string; tags: string[] }
  | { op: 'revalidate'; tag: string }
  | { op: 'prune' }
  | { op: 'mode' };

function deploy(name: string, ops: Op[], env: Record<string, string> = {}): unknown[] {
  const distDir = path.join(tmp, 'hbuilds', 'versions', name, '.next', 'server');
  fs.mkdirSync(distDir, { recursive: true });
  const raw = execFileSync(process.execPath, [worker, distDir, JSON.stringify(ops)], {
    env: { ...process.env, NODE_ENV: 'production', DK_NEXT_CACHE_DIR: cacheDir, ...env },
    encoding: 'utf8',
  });
  return JSON.parse(raw) as unknown[];
}

let failed = 0;
function check(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed += 1;
  process.stdout.write(`${ok ? 'PASS' : 'FAIL'} ${name}${ok ? '' : ` — got ${JSON.stringify(actual)}, want ${JSON.stringify(expected)}`}\n`);
}

const KEY = 'public-news:article:v2,demo-slug,az';
const TAG = 'public-news-article:demo-slug';
const LIST_KEY = 'public-news:index-v2';
const LIST_TAG = 'public-news';

try {
  // deploy A: first visit writes the entries
  const a = deploy('a', [
    { op: 'mode' },
    { op: 'set', key: KEY, tags: [TAG], value: { title: 'v1' } },
    { op: 'set', key: LIST_KEY, tags: [LIST_TAG], value: ['demo-slug'] },
    { op: 'get', key: KEY, tags: [TAG] },
  ]);
  check('deploy A: persistent folder in use', a[0], 'persistent');
  check('deploy A: entry readable', a[3], { title: 'v1' });
  check('cache folder is outside the build (versioned)', fs.existsSync(path.join(cacheDir, 'v1', 'fetch')), true);

  // deploy B (new folder, new process): the cache survived
  const b = deploy('b', [
    { op: 'get', key: KEY, tags: [TAG] },
    { op: 'get', key: LIST_KEY, tags: [LIST_TAG] },
    // admin edits the article → revalidateTag
    { op: 'revalidate', tag: TAG },
    { op: 'get', key: KEY, tags: [TAG] },
    { op: 'get', key: LIST_KEY, tags: [LIST_TAG] },
    { op: 'set', key: KEY, tags: [TAG], value: { title: 'v2' } },
    { op: 'get', key: KEY, tags: [TAG] },
  ]);
  check('deploy B: entry survived the deploy', b[0], { title: 'v1' });
  check('deploy B: list survived the deploy', b[1], ['demo-slug']);
  check('deploy B: after revalidateTag the old entry is gone', b[3], null);
  check('deploy B: other tags untouched', b[4], ['demo-slug']);
  check('deploy B: new data after re-read', b[6], { title: 'v2' });

  // deploy C: revalidated tag before a write that never happened must not resurrect old data
  deploy('c', [{ op: 'set', key: 'k-old', tags: ['t-old'], value: 'old' }]);
  const d = deploy('d', [{ op: 'revalidate', tag: 't-old' }]);
  check('deploy D: revalidate ok', d[0], 'ok');
  const e = deploy('e', [
    { op: 'get', key: 'k-old', tags: ['t-old'] },
    { op: 'get', key: KEY, tags: [TAG] },
  ]);
  check('deploy E: tag expiry persisted across restart (no stale data)', e[0], null);
  check('deploy E: entry written after the expiry still served', e[1], { title: 'v2' });

  // schema version bump: a v2 store never reads v1 entries
  fs.renameSync(path.join(cacheDir, 'v1'), path.join(cacheDir, 'v1-keep'));
  const f = deploy('f', [{ op: 'get', key: KEY, tags: [TAG] }]);
  check('without the v1 folder nothing is read (a schema bump starts a new folder)', f[0], null);
  fs.rmSync(path.join(cacheDir, 'v1'), { recursive: true, force: true });
  fs.renameSync(path.join(cacheDir, 'v1-keep'), path.join(cacheDir, 'v1'));

  // disk cap: 20 entries × ~1 KB with a 10 KB cap → oldest removed down to 80 %, newest kept
  const capDir = path.join(tmp, 'cap-cache');
  const big = 'x'.repeat(1000);
  const capOps: Op[] = Array.from({ length: 20 }, (_, i) => ({ op: 'set' as const, key: `cap-${i}`, tags: ['cap'], value: `${i}${big}` }));
  deploy('cap', [...capOps, { op: 'prune' }], { DK_NEXT_CACHE_DIR: capDir, DK_NEXT_CACHE_MAX_MB: String(10 / 1024) });
  const capFiles = fs.readdirSync(path.join(capDir, 'v1', 'fetch'));
  const capBytes = capFiles.reduce((n, f) => n + fs.statSync(path.join(capDir, 'v1', 'fetch', f)).size, 0);
  check('disk cap: total under 80 % of the cap', capBytes <= 10 * 1024 * 0.8, true);
  const capAfter = deploy('cap2', [{ op: 'get', key: 'cap-19', tags: ['cap'] }, { op: 'get', key: 'cap-0', tags: ['cap'] }], { DK_NEXT_CACHE_DIR: capDir });
  check('disk cap: newest entry kept', typeof capAfter[0] === 'string' && (capAfter[0] as string).startsWith('19'), true);
  check('disk cap: oldest entry removed', capAfter[1], null);

  // folder not writable → standard Next cache, site keeps working
  const ro = path.join(tmp, 'read-only');
  fs.mkdirSync(ro);
  fs.chmodSync(ro, 0o500);
  const g = deploy(
    'g',
    [
      { op: 'mode' },
      { op: 'set', key: 'k-fallback', tags: ['t'], value: 'x' },
      { op: 'get', key: 'k-fallback', tags: ['t'] },
    ],
    { DK_NEXT_CACHE_DIR: path.join(ro, 'cache') }
  );
  check('unwritable folder: falls back', g[0], 'fallback');
  check('unwritable folder: standard cache still works', g[2], 'x');
  fs.chmodSync(ro, 0o700);

  const h = deploy('h', [{ op: 'mode' }], { DK_NEXT_CACHE_DISABLE: '1' });
  check('DK_NEXT_CACHE_DISABLE=1: standard cache', h[0], 'fallback');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}

process.exit(failed ? 1 : 0);
