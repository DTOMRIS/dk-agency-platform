/** Offline DB boundary tests; no SMTP, remote DB or Telegram. Run: tsx --test. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { canTransition, LISTING_STATUSES } from '../lib/utils/listingStatus';

type Row = { id: number; status: string; isShowcase: boolean; isFeatured: boolean; rejectedReason: string | null };
type Predicate = (row: Row) => boolean;
type Result = { success: boolean; changed?: boolean; error?: string };
type Input = { status: string; isShowcase?: boolean; isFeatured?: boolean; rejectedReason?: string };
function load(path: string, modules: Record<string, unknown>) {
  const code = ts.transpileModule(readFileSync(new URL(path, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const scope = { exports: {} as Record<string, unknown>, console: { error: () => undefined },
    require: (key: string) => { assert.ok(key in modules, `Unexpected dependency: ${key}`); return modules[key]; } };
  runInNewContext(code, scope); return scope.exports;
}
function fixture() {
  const state = { available: true, rows: [{ id: 1, status: 'committee_review', isShowcase: false, isFeatured: true, rejectedReason: null }] as Row[],
    after: [] as Array<() => Promise<void>>, throws: new Set<number>(), races: new Set<number>(), writes: 0, notified: [] as Array<{ id: number; status: string; reason: string | null }>, admin: true };
  const columns = Object.fromEntries(['id', 'status', 'isShowcase', 'isFeatured'].map(key => [key, key]));
  const db = {
    select: () => ({ from: () => ({ where: async (predicate: Predicate) => state.rows.filter(predicate).map(row => ({ ...row })) }) }),
    update: () => ({ set: (values: Partial<Row>) => ({ where: (predicate: Predicate) => ({ returning: async () => {
      const candidates = state.rows.filter(predicate);
      if (candidates.some(row => state.throws.has(row.id))) throw new Error('DB failure');
      const matching = candidates.filter(row => !state.races.has(row.id));
      for (const row of matching) { Object.assign(row, values); state.writes++; }
      return matching.map(row => ({ id: row.id }));
    } }) }) }),
  };
  const notifyListingStatus = async (id: number, status: string) => {
    state.notified.push({ id, status, reason: state.rows.find(row => row.id === id)?.rejectedReason ?? null });
  };
  const modules: Record<string, unknown> = {
    'drizzle-orm': { eq: (column: keyof Row, value: unknown) => (row: Row) => row[column] === value,
      and: (...predicates: Predicate[]) => (row: Row) => predicates.every(predicate => predicate(row)),
      inArray: (column: keyof Row, values: unknown[]) => (row: Row) => values.includes(row[column]) },
    '@/lib/db/schema': { listings: columns, listingLeads: {}, listingMedia: {}, listingReviews: {} },
    '@/lib/data/mockListings': { MOCK_LISTINGS: [] }, '@/lib/listings/pending-statuses': { pendingCountSql: {} },
    '@/lib/utils/listingStatus': { canTransition, LISTING_STATUSES },
    '@/lib/cache/public-cache': { PUBLIC_CACHE_TAGS: { listings: 'listings' }, invalidatePublicCache: () => undefined },
    '@/lib/listings/status-notification': { notifyListingStatus },
    '@/lib/api/guards': { requireApiAdmin: async () => state.admin ? { ok: true } : { ok: false, response: { status: 401 } } },
    'next/server': { after: (job: () => Promise<void>) => state.after.push(job), NextResponse: { json: (payload: unknown, opts?: { status: number }) => ({ status: opts?.status ?? 200, payload }) } },
  };
  modules['@/lib/db'] = { get db() { return state.available ? db : null; }, get dbAvailable() { return state.available; } };
  const repository = load('../lib/repositories/listingRepository.ts', modules);
  modules['@/lib/repositories/listingRepository'] = repository;
  const route = load('../app/api/listings/[id]/status/route.ts', modules);
  const batch = load('../lib/listings/set-status.ts', modules);
  const update = repository.updateListingStatus as (id: number, input: Input) => Promise<Result>;
  const patch = (input: unknown, id = '1') => (route.PATCH as (req: unknown, ctx: unknown) => Promise<{ status: number }>)({ json: async () => input }, { params: Promise.resolve({ id }) });
  const set = batch.setListingsStatus as (ids: number[], target: string, reason?: string, options?: { defer: (job: () => Promise<void>) => void }) => Promise<{ updated: number; skipped: number; errors: string[] }>;
  return { state, update, patch, set };
}

test('repository rejects unavailable, missing and forbidden transitions without writes', async () => {
  const { state, update } = fixture(); state.available = false;
  assert.equal((await update(1, { status: 'showcase_ready' })).error, 'unavailable'); state.available = true;
  assert.equal((await update(999, { status: 'showcase_ready' })).error, 'not_found');
  assert.equal((await update(1, { status: 'sold' })).error, 'invalid_transition'); assert.equal(state.writes, 0);
});
test('single publish sets showcase; same-status edit preserves omitted flags and sends no repeat notification', async () => {
  const { state, patch, update } = fixture();
  assert.equal((await patch({ status: 'showcase_ready' })).status, 200);
  assert.equal(state.rows[0].isShowcase, true); assert.equal(state.rows[0].isFeatured, true);
  assert.equal(state.notified.length, 0); assert.equal(state.after.length, 1); await state.after[0]();
  assert.equal(state.notified.length, 1);
  const result = await update(1, { status: 'showcase_ready' }); assert.equal(result.changed, false);
  assert.equal((await patch({ status: 'showcase_ready' })).status, 200); assert.equal(state.notified.length, 1);
  assert.equal(state.rows[0].isFeatured, true);
});
test('single CAS race returns conflict, never success or notification', async () => {
  const { state, update, patch } = fixture(); state.races.add(1);
  assert.equal((await update(1, { status: 'showcase_ready' })).error, 'conflict');
  assert.equal((await patch({ status: 'showcase_ready' })).status, 409);
  assert.equal(state.writes, 0); assert.equal(state.notified.length, 0);
});
test('single endpoint validates id/status and reports missing DB rows without notification', async () => {
  const { state, patch } = fixture();
  for (const id of ['NaN', '-1', '1e2', '0']) assert.equal((await patch({ status: 'showcase_ready' }, id)).status, 400);
  assert.equal((await patch({ status: 'fake' })).status, 400);
  assert.equal((await patch({ status: 'showcase_ready' }, '99')).status, 404);
  state.available = false; assert.equal((await patch({ status: 'showcase_ready' })).status, 503);
  state.admin = false; assert.equal((await patch({ status: 'showcase_ready' })).status, 401);
  assert.equal(state.notified.length, 0);
});
test('shared status publishes and rejects once, with actual persisted rejection reason', async () => {
  const { state, set } = fixture();
  assert.equal((await set([1], 'showcase_ready')).updated, 1); assert.equal(state.rows[0].isShowcase, true);
  assert.equal((await set([1], 'showcase_ready')).updated, 0);
  assert.equal((await set([1], 'rejected', '  İcarə müqaviləsi yoxdur  ')).updated, 1);
  assert.equal((await set([1], 'rejected', 'repeat')).updated, 0);
  assert.equal(state.notified.length, 2); assert.equal(state.notified[1].reason, 'İcarə müqaviləsi yoxdur');
});
test('batch reports per-id missing/invalid/raced rows while notifying only committed row', async () => {
  const { state, set } = fixture(); state.rows.push({ ...state.rows[0], id: 2 }, { ...state.rows[0], id: 3, status: 'sold' }); state.races.add(2);
  const result = await set([1, 2, 3, 999], 'showcase_ready');
  assert.equal(result.updated, 1); assert.equal(result.skipped, 3); assert.equal(result.errors.length, 3);
  assert.equal(state.notified.length, 1); assert.equal(state.notified[0].id, 1);
});
test('batch unavailable and invalid ids do not claim success', async () => {
  const { state, set } = fixture(); state.available = false;
  assert.equal((await set([1], 'showcase_ready')).updated, 0); state.available = true;
  assert.ok((await set([-1], 'showcase_ready')).errors.length); assert.equal(state.writes, 0);
});


test('batch continues after one DB exception and notifies only later committed rows', async () => {
  const { state, set } = fixture(); state.rows.push({ ...state.rows[0], id: 2 }); state.throws.add(1);
  const result = await set([1, 2], 'showcase_ready');
  assert.equal(result.updated, 1); assert.equal(result.skipped, 1);
  assert.equal(result.errors[0], '#1: update failed'); assert.equal(state.rows[0].status, 'committee_review');
  assert.equal(state.rows[1].status, 'showcase_ready'); assert.equal(state.notified.length, 1);
  assert.equal(state.notified[0].id, 2);
});
test('deferred batch returns committed results before notification and schedules no repeat work', async () => {
  const { state, set } = fixture(); const defer = (job: () => Promise<void>) => { state.after.push(job); };
  const result = await set([1], 'showcase_ready', undefined, { defer });
  assert.equal(result.updated, 1); assert.equal(state.rows[0].status, 'showcase_ready');
  assert.equal(state.notified.length, 0); assert.equal(state.after.length, 1);
  assert.equal((await set([1], 'showcase_ready', undefined, { defer })).updated, 0);
  assert.equal(state.after.length, 1); await state.after[0]();
  assert.equal(state.notified.length, 1); assert.equal(state.notified[0].id, 1);
});
