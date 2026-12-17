/**
 * @file next-cache-handler.cjs
 * @purpose TASK-0592 — Next.js data cache (`unstable_cache`) that survives a deploy.
 *
 * Why: Hostinger builds every deploy into a new `hbuilds/versions/<n>/` folder, so `.next/cache/fetch-cache` starts
 * empty after each deploy and every news page / list goes back to Neon (TASK-0590 found it; measured on 15.12).
 * This handler keeps the data-cache entries (kind FETCH) in a folder outside the build: `~/dk-next-cache/v<N>/`
 * (`DK_NEXT_CACHE_DIR` overrides the base). Everything else (pages, route handlers, ISR) goes to Next's own
 * file-system cache unchanged.
 *
 * Rules:
 * - Tag expiry (`revalidateTag` from admin edit / approve / delete) is stored on disk too (`tags.json`), because
 *   Next keeps it only in process memory: without it a restart or a new deploy would serve an entry a tag had
 *   already expired. The in-process Next manifest is still updated (via the delegate), so both checks agree.
 * - CACHE_SCHEMA_V is part of the folder name. Bump it when the shape of a cached value changes: the new code never
 *   reads the old entries, and the old `v*` folders are removed at start.
 * - If the folder cannot be created or written, the handler silently becomes Next's standard cache (the site never
 *   breaks because of the cache). `DK_NEXT_CACHE_DISABLE=1` does the same on purpose.
 * - Disk is capped (DK_NEXT_CACHE_MAX_MB, default 200): past the cap the oldest entries are removed down to 80 %.
 *
 * Loaded only in production (next.config.ts). Next constructs this class once per request — all state lives in the
 * module-level store below. Next also bundles this file into Edge-runtime routes (api/franchise/result-card), where
 * Node modules do not exist: there nothing is required and the handler caches nothing (no Edge route uses the data
 * cache or expires tags).
 */
'use strict';
/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS on purpose: Next loads this file at runtime, unbundled, and it requires Next's own FileSystemCache. */

const IS_EDGE = typeof process === 'undefined' || process.env.NEXT_RUNTIME === 'edge';

let fs = null;
let path = null;
let os = null;
let crypto = null;
/** Next's own handler (pages, route handlers). Internal path: if a Next upgrade moves it, non-data kinds go uncached. */
let FileSystemCache = null;
if (!IS_EDGE) {
  fs = require('node:fs');
  path = require('node:path');
  os = require('node:os');
  crypto = require('node:crypto');
  try {
    const mod = require('next/dist/server/lib/incremental-cache/file-system-cache.js');
    FileSystemCache = mod.default || mod;
  } catch {
    FileSystemCache = null;
  }
}

const CACHE_SCHEMA_V = 1;
const MAX_DISK_BYTES = (Number(process.env.DK_NEXT_CACHE_MAX_MB) || 200) * 1024 * 1024;
const PRUNE_TARGET = 0.8;
const MAX_MEMORY_BYTES = 32 * 1024 * 1024;
const PRUNE_EVERY_SETS = 200;
const TAGS_RELOAD_MS = 1000;
const FETCH_KIND = 'FETCH';

/** @type {null | false | ReturnType<typeof openStore>} null = not opened yet, false = unavailable (fallback). */
let store = null;

function cacheBaseDir() {
  return process.env.DK_NEXT_CACHE_DIR || path.join(os.homedir(), 'dk-next-cache');
}

function openStore() {
  const base = cacheBaseDir();
  const dir = path.join(base, `v${CACHE_SCHEMA_V}`);
  const fetchDir = path.join(dir, 'fetch');
  fs.mkdirSync(fetchDir, { recursive: true });
  const probe = path.join(dir, `.probe-${crypto.randomBytes(6).toString('hex')}`);
  fs.writeFileSync(probe, 'ok');
  fs.unlinkSync(probe);
  const s = {
    base,
    dir,
    fetchDir,
    tagsFile: path.join(dir, 'tags.json'),
    /** tag → { stale?: ms, expired?: ms } */
    tags: {},
    tagsMtime: 0,
    tagsCheckedAt: 0,
    /** key → { json, entry } — insertion order = LRU order. */
    memory: new Map(),
    memoryBytes: 0,
    setsSincePrune: 0,
    pruning: false,
  };
  reloadTags(s);
  return s;
}

function getStore() {
  if (store !== null) return store;
  if (IS_EDGE || process.env.DK_NEXT_CACHE_DISABLE === '1') {
    store = false;
    return store;
  }
  try {
    store = openStore();
  } catch (error) {
    store = false;
    console.warn(`[dk-next-cache] ${cacheBaseDir()} is not writable, using the standard Next.js cache:`, error && error.message);
    return store;
  }
  const opened = store;
  const timer = setTimeout(() => {
    removeOldSchemaDirs(opened);
    void prune(opened);
  }, 30_000);
  if (typeof timer.unref === 'function') timer.unref();
  return store;
}

function removeOldSchemaDirs(s) {
  try {
    for (const name of fs.readdirSync(s.base)) {
      if (/^v\d+$/.test(name) && name !== `v${CACHE_SCHEMA_V}`) {
        fs.rmSync(path.join(s.base, name), { recursive: true, force: true });
      }
    }
  } catch {
    // best effort
  }
}

function entryFile(s, key) {
  return path.join(s.fetchDir, `${crypto.createHash('sha256').update(key).digest('hex')}.json`);
}

function writeAtomic(file, data) {
  const tmp = `${file}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, data);
  fs.renameSync(tmp, file);
}

// --- tags --------------------------------------------------------------------------------------------------------

function reloadTags(s) {
  try {
    const st = fs.statSync(s.tagsFile);
    if (st.mtimeMs !== s.tagsMtime) {
      const parsed = JSON.parse(fs.readFileSync(s.tagsFile, 'utf8'));
      s.tags = parsed && typeof parsed === 'object' ? parsed : {};
      s.tagsMtime = st.mtimeMs;
    }
  } catch {
    // no file yet (or unreadable) — keep what we have
  }
  s.tagsCheckedAt = Date.now();
}

/** Another process (the previous deploy during a switch-over) may have expired a tag. */
function refreshTags(s) {
  if (Date.now() - s.tagsCheckedAt > TAGS_RELOAD_MS) reloadTags(s);
}

function isExpiredByTags(s, tags, lastModified) {
  const now = Date.now();
  for (const tag of tags) {
    const e = s.tags[tag];
    if (!e) continue;
    if (typeof e.expired === 'number' && e.expired <= now && e.expired > lastModified) return true;
    if (typeof e.stale === 'number' && e.stale > lastModified) return true;
  }
  return false;
}

// --- memory layer ------------------------------------------------------------------------------------------------

function memoryGet(s, key) {
  const hit = s.memory.get(key);
  if (!hit) return null;
  s.memory.delete(key);
  s.memory.set(key, hit);
  return hit.entry;
}

function memorySet(s, key, entry, size) {
  memoryDelete(s, key);
  if (size > MAX_MEMORY_BYTES / 4) return;
  s.memory.set(key, { entry, size });
  s.memoryBytes += size;
  for (const [oldKey, old] of s.memory) {
    if (s.memoryBytes <= MAX_MEMORY_BYTES) break;
    s.memory.delete(oldKey);
    s.memoryBytes -= old.size;
  }
}

function memoryDelete(s, key) {
  const hit = s.memory.get(key);
  if (!hit) return;
  s.memory.delete(key);
  s.memoryBytes -= hit.size;
}

// --- disk cap ----------------------------------------------------------------------------------------------------

async function prune(s) {
  if (s.pruning) return;
  s.pruning = true;
  try {
    const names = await fs.promises.readdir(s.fetchDir);
    const files = [];
    let total = 0;
    for (const name of names) {
      const file = path.join(s.fetchDir, name);
      try {
        const st = await fs.promises.stat(file);
        if (name.endsWith('.tmp')) {
          // a write that died half-way; anything older than a minute is garbage
          if (Date.now() - st.mtimeMs > 60_000) await fs.promises.unlink(file);
          continue;
        }
        files.push({ file, size: st.size, mtime: st.mtimeMs });
        total += st.size;
      } catch {
        // removed meanwhile
      }
    }
    files.sort((a, b) => a.mtime - b.mtime);
    if (total > MAX_DISK_BYTES) {
      while (files.length > 0 && total > MAX_DISK_BYTES * PRUNE_TARGET) {
        const oldest = files.shift();
        try {
          await fs.promises.unlink(oldest.file);
        } catch {
          // already gone
        }
        total -= oldest.size;
      }
      s.memory.clear();
      s.memoryBytes = 0;
    }
    // A tag record only matters for entries written before it; drop records older than the oldest entry.
    const oldest = files.length > 0 ? files[0].mtime : Date.now();
    reloadTags(s);
    let changed = false;
    for (const [tag, e] of Object.entries(s.tags)) {
      const at = Math.max(e.stale || 0, e.expired || 0);
      if (at < oldest - 60_000) {
        delete s.tags[tag];
        changed = true;
      }
    }
    if (changed) {
      writeAtomic(s.tagsFile, JSON.stringify(s.tags));
      s.tagsMtime = fs.statSync(s.tagsFile).mtimeMs;
    }
  } catch {
    // best effort
  } finally {
    s.pruning = false;
  }
}

// --- handler -----------------------------------------------------------------------------------------------------

class DkNextCacheHandler {
  constructor(ctx) {
    this.store = getStore();
    this.delegate = FileSystemCache ? new FileSystemCache(ctx) : null;
  }

  async get(key, ctx) {
    const s = this.store;
    if (!s || !ctx || ctx.kind !== FETCH_KIND) {
      return this.delegate ? this.delegate.get(key, ctx) : null;
    }
    refreshTags(s);
    let entry = memoryGet(s, key);
    if (!entry) {
      try {
        const json = await fs.promises.readFile(entryFile(s, key), 'utf8');
        entry = JSON.parse(json);
        if (!entry || entry.key !== key || !entry.value) return null;
        memorySet(s, key, entry, json.length);
      } catch {
        return null;
      }
    }
    const tags = [...(entry.tags || []), ...(ctx.tags || []), ...(ctx.softTags || [])];
    if (isExpiredByTags(s, tags, entry.lastModified)) {
      memoryDelete(s, key);
      return null;
    }
    return { lastModified: entry.lastModified, value: entry.value };
  }

  async set(key, data, ctx) {
    const s = this.store;
    if (!s || !ctx || !ctx.fetchCache) {
      return this.delegate ? this.delegate.set(key, data, ctx) : undefined;
    }
    memoryDelete(s, key);
    const file = entryFile(s, key);
    if (!data) {
      try {
        fs.unlinkSync(file);
      } catch {
        // nothing stored
      }
      return undefined;
    }
    const entry = { key, lastModified: Date.now(), tags: ctx.tags || data.tags || [], value: data };
    const json = JSON.stringify(entry);
    try {
      writeAtomic(file, json);
      memorySet(s, key, entry, json.length);
    } catch {
      // disk full / folder gone — the value is simply not cached
    }
    s.setsSincePrune += 1;
    if (s.setsSincePrune >= PRUNE_EVERY_SETS) {
      s.setsSincePrune = 0;
      void prune(s);
    }
    return undefined;
  }

  async revalidateTag(tagOrTags, durations) {
    // Keeps Next's in-process tag manifest in step (it is checked again after every get).
    if (this.delegate) await this.delegate.revalidateTag(tagOrTags, durations);
    const s = this.store;
    if (!s) return;
    const tags = typeof tagOrTags === 'string' ? [tagOrTags] : tagOrTags || [];
    if (tags.length === 0) return;
    const now = Date.now();
    reloadTags(s);
    for (const tag of tags) {
      const e = { ...(s.tags[tag] || {}) };
      if (durations) {
        e.stale = now;
        if (durations.expire !== undefined) e.expired = now + durations.expire * 1000;
      } else {
        e.expired = now;
      }
      s.tags[tag] = e;
    }
    try {
      writeAtomic(s.tagsFile, JSON.stringify(s.tags));
      s.tagsMtime = fs.statSync(s.tagsFile).mtimeMs;
    } catch {
      // in memory it still applies to this process
    }
  }

  resetRequestCache() {
    if (this.delegate && typeof this.delegate.resetRequestCache === 'function') this.delegate.resetRequestCache();
  }
}

module.exports = DkNextCacheHandler;
module.exports.default = DkNextCacheHandler;
module.exports.CACHE_SCHEMA_V = CACHE_SCHEMA_V;
/** Tests only: run the disk-cap pass now instead of after 30 s / 200 writes. */
module.exports.pruneNow = () => (store ? prune(store) : Promise.resolve());
