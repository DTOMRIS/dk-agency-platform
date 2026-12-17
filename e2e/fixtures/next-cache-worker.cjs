/**
 * TASK-0592 test worker: one process = one "deploy". Runs Next's real IncrementalCache with the DK handler,
 * so Next's in-process tag manifest starts empty every time — the same as a restart / new hbuilds version.
 * Usage: node next-cache-worker.cjs <serverDistDir> '<json ops>'  → prints a JSON array of results.
 * ops: {op:'set', key, tags, value} | {op:'get', key, tags} | {op:'revalidate', tag} | {op:'prune'} | {op:'mode'}
 */
'use strict';
/* eslint-disable @typescript-eslint/no-require-imports -- loads the CommonJS handler and Next internals as Next does. */
const path = require('node:path');
const root = path.join(__dirname, '..', '..');
const { IncrementalCache } = require(path.join(root, 'node_modules/next/dist/server/lib/incremental-cache'));
const { nodeFs } = require(path.join(root, 'node_modules/next/dist/server/lib/node-fs-methods'));
const Handler = require(path.join(root, 'lib/cache/next-cache-handler.cjs'));

const [serverDistDir, opsJson] = process.argv.slice(2);

function newCache() {
  // Next builds one IncrementalCache (and one handler) per request.
  return new IncrementalCache({
    fs: nodeFs,
    dev: false,
    requestHeaders: {},
    minimalMode: false,
    serverDistDir,
    flushToDisk: true,
    maxMemoryCacheSize: 50 * 1024 * 1024,
    previewProps: { previewModeId: 'test', previewModeEncryptionKey: 'k', previewModeSigningKey: 's' },
    prerenderManifest: { version: 4, routes: {}, dynamicRoutes: {}, notFoundRoutes: [], preview: {} },
    fetchCacheKeyPrefix: '',
    CurCacheHandler: Handler,
  });
}

(async () => {
  const out = [];
  for (const o of JSON.parse(opsJson)) {
    const cache = newCache();
    if (o.op === 'set') {
      await cache.set(o.key, { kind: 'FETCH', data: { headers: {}, body: JSON.stringify(o.value), status: 200, url: '' }, revalidate: false }, { fetchCache: true, tags: o.tags, revalidate: false });
      out.push('ok');
    } else if (o.op === 'get') {
      const hit = await cache.get(o.key, { kind: 'FETCH', tags: o.tags, softTags: [], revalidate: false });
      out.push(hit && hit.value ? JSON.parse(hit.value.data.body) : null);
    } else if (o.op === 'revalidate') {
      await cache.revalidateTag([o.tag], { expire: 0 });
      out.push('ok');
    } else if (o.op === 'prune') {
      await Handler.pruneNow();
      out.push('ok');
    } else if (o.op === 'mode') {
      out.push(new Handler({ fs: nodeFs, serverDistDir, flushToDisk: true, revalidatedTags: [] }).store ? 'persistent' : 'fallback');
    }
  }
  process.stdout.write(JSON.stringify(out));
  process.exit(0);
})().catch((e) => {
  process.stderr.write(String(e && e.stack));
  process.exit(2);
});
