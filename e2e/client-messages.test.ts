/**
 * TASK-0601: every client component gets the translation namespaces it reads.
 * Walks the import graph from each app/ route file. A client file that reads namespace N (useTranslations('N…'),
 * useMessages() … .N, or a namespace string passed as a prop/config) must sit only under routes that receive N:
 * globally, through the segment's <SegmentMessages>, or the dashboard (which has its own full provider).
 * Run with: npx tsx e2e/client-messages.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { SEGMENT_NAMESPACES, SERVER_ONLY_NAMESPACES, globalClientMessages, type MessageSegment } from '../lib/i18n/client-messages';

const root = path.join(__dirname, '..');
const rel = (p: string) => path.relative(root, p).split(path.sep).join('/');
const all = JSON.parse(readFileSync(path.join(root, 'messages/az.json'), 'utf8')) as Record<string, unknown>;
const namespaces = Object.keys(all);
const globalNs = new Set(Object.keys(globalClientMessages(all)));

const files: string[] = [];
function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mjs)$/.test(name)) files.push(rel(p));
  }
}
for (const d of ['app', 'components', 'lib']) walk(path.join(root, d));
const fileSet = new Set(files);
const src = new Map(files.map((f) => [f, readFileSync(path.join(root, f), 'utf8')]));

function resolve(from: string, spec: string): string | null {
  let base: string;
  if (spec.startsWith('@/')) base = spec.slice(2);
  else if (spec.startsWith('.')) base = path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));
  else return null;
  for (const c of [base, `${base}.tsx`, `${base}.ts`, `${base}/index.tsx`, `${base}/index.ts`]) if (fileSet.has(c)) return c;
  return null;
}
const importRe = /(?:import|export)[^'"]*?from\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const importers = new Map<string, Set<string>>();
for (const f of files) {
  for (const m of src.get(f)!.matchAll(importRe)) {
    const r = resolve(f, m[1] ?? m[2]);
    if (!r) continue;
    if (!importers.has(r)) importers.set(r, new Set());
    importers.get(r)!.add(f);
  }
}

const isClient = (f: string) => /^\s*['"]use client['"]/m.test(src.get(f)!);
/** Namespaces a file reads: useTranslations('a' | cond ? 'a' : 'b'), useMessages() … .a, t('a.…') on a root
 *  translator, and `namespace: 'a'` in a quiz/sector config that a dynamic useTranslations(namespace) gets. */
function readsOf(f: string): Set<string> {
  const out = new Set<string>();
  const s = src.get(f)!;
  for (const m of s.matchAll(/useTranslations\(([^)]*)\)/g)) for (const q of m[1].matchAll(/['"`]([A-Za-z0-9_]+)/g)) out.add(q[1]);
  for (const m of s.matchAll(/useMessages\(\)[^;]*?\}\s*\)\s*\.([A-Za-z0-9_]+)/g)) out.add(m[1]);
  if (/useTranslations\(\s*\)/.test(s)) for (const m of s.matchAll(/\bt\(\s*['"`]([A-Za-z0-9_]+)\./g)) out.add(m[1]);
  const noServerCalls = s.replace(/getTranslations\(\s*\{[^}]*\}/g, '');
  for (const m of noServerCalls.matchAll(/namespace:\s*['"`]([A-Za-z0-9_]+)/g)) out.add(m[1]);
  return out;
}

const ROUTE_FILE = /^app\/.*\/(page|layout|template|not-found|error|loading|default)\.tsx$|^app\/(page|layout|not-found|error)\.tsx$/;
function routesOf(f: string): Set<string> {
  const seen = new Set([f]);
  const stack = [f];
  const out = new Set<string>();
  while (stack.length) {
    const x = stack.pop()!;
    if (ROUTE_FILE.test(x)) out.add(x);
    for (const p of importers.get(x) ?? []) {
      if (seen.has(p)) continue;
      seen.add(p);
      stack.push(p);
    }
  }
  return out;
}
/** First URL segment of a route file, without the [locale] folder and route groups. */
function segmentOf(route: string): string {
  const parts = route.split('/').slice(1, -1).filter((p) => p !== '[locale]' && !/^\(.*\)$/.test(p));
  return parts[0] ?? '';
}

const problems: string[] = [];
const readers = files.filter((f) => isClient(f) || /^\s*namespace:\s*['"`]/m.test(src.get(f)!));
for (const f of readers) {
  const reads = readsOf(f);
  for (const ns of reads) {
    if (!namespaces.includes(ns) || globalNs.has(ns)) continue;
    for (const route of routesOf(f)) {
      const seg = segmentOf(route);
      if (seg === 'dashboard') continue; // app/dashboard/layout.tsx passes the full messages
      if (route.startsWith('app/toolkit/pnl-simulator/')) continue; // own full provider
      const given = (SEGMENT_NAMESPACES as Record<string, readonly string[]>)[seg] ?? [];
      if (!given.includes(ns)) problems.push(`${f} reads «${ns}» but ${route} (segment «${seg || '/'}») does not receive it`);
    }
  }
}

assert.deepEqual(problems, [], `missing namespaces:\n${problems.join('\n')}`);

// Server-only namespaces are not referenced by any client file.
for (const ns of SERVER_ONLY_NAMESPACES) {
  const users = files.filter((f) => isClient(f) && readsOf(f).has(ns));
  assert.deepEqual(users, [], `«${ns}» is marked server-only but client files read it`);
}

// Every segment with namespaces has a SegmentMessages wrapper in both the AZ mirror and the [locale] layout.
for (const seg of Object.keys(SEGMENT_NAMESPACES) as MessageSegment[]) {
  for (const layout of [`app/${seg}/layout.tsx`, `app/[locale]/${seg}/layout.tsx`]) {
    const dir = path.join(root, path.dirname(layout));
    if (!existsSync(dir)) continue;
    const s = existsSync(path.join(root, layout)) ? readFileSync(path.join(root, layout), 'utf8') : '';
    const reexport = /export \{ default \} from '@\/app\//.test(s);
    assert.ok(reexport || s.includes(`<SegmentMessages segment="${seg}">`), `${layout} must wrap children in <SegmentMessages segment="${seg}">`);
  }
}

const kb = (o: unknown) => Math.round(Buffer.byteLength(JSON.stringify(o)) / 1024);
console.log(`client-messages: OK — global ${kb(globalClientMessages(all))} KB of ${kb(all)} KB (az)`);
