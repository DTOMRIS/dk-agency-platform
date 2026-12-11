/** Offline server-action boundary tests. Run: npx tsx --test e2e/quick-listing-action.test.ts */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = readFileSync(new URL('../app/actions/quick-listing.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;

type Input = { text: string; locale: string; images?: string[] };
type Result = { ok: boolean; error?: string; item?: { title: string; currency: string } };

function fixture() {
  const state = {
    authenticated: true,
    allowed: true,
    calls: 0,
    candidates: 1,
    items: [{ currency: 'AZN', title: 'Kafe devir olunur' }],
    errors: [] as string[],
    lastRequest: null as Record<string, unknown> | null,
    lastRateKey: '',
  };
  const modules: Record<string, unknown> = {
    zod: require('zod'),
    '@/lib/api/guards': {
      requireApiMember: async () => state.authenticated
        ? { ok: true, session: { email: 'Owner@Example.com' } }
        : { ok: false },
    },
    '@/lib/ai-router': {
      callAIJson: async (request: Record<string, unknown>) => {
        state.calls += 1;
        state.lastRequest = request;
        return { data: {} };
      },
    },
    '@/lib/listings/whatsapp-import': {
      splitWhatsAppMessages: (text: string) => text.includes('---') ? [{}, {}] : [{}],
      parseWhatsAppListings: async (text: string, caller: (system: string, user: string) => Promise<unknown>) => {
        await caller('Extract factual listings.', text);
        return { items: state.items, candidates: state.candidates, skipped: [], errors: state.errors, truncated: false };
      },
    },
    '@/lib/utils/rate-limit': {
      RATE_LIMITS: { orchestratorAi: {} },
      checkRateLimit: (key: string) => { state.lastRateKey = key; return { success: state.allowed }; },
    },
  };
  const scope = {
    exports: {} as { draftQuickListing: (input: Input) => Promise<Result> },
    require: (name: string) => {
      assert.ok(name in modules, `Unexpected dependency: ${name}`);
      return modules[name];
    },
  };
  runInNewContext(compiled, scope);
  return { state, run: scope.exports.draftQuickListing };
}
const input = { text: 'Bakıda işlək kafe 45000 AZN-ə devir olunur.', locale: 'az' };

test('anonymous requests cannot call AI', async () => {
  const { state, run } = fixture(); state.authenticated = false;
  assert.equal((await run(input)).error, 'auth'); assert.equal(state.calls, 0);
});
test('invalid and overlong input cannot call AI', async () => {
  const { state, run } = fixture();
  for (const value of [{ ...input, text: 'x' }, { ...input, text: 'x'.repeat(3501) }, { ...input, locale: 'xx' }]) {
    assert.equal((await run(value)).error, 'validation');
  }
  assert.equal(state.calls, 0);
});
test('bulk message input stays outside member extraction', async () => {
  const { state, run } = fixture();
  assert.equal((await run({ ...input, text: `${input.text}\n---\nBaşqa elan` })).error, 'ambiguous');
  assert.equal(state.calls, 0);
});
test('member rate limit blocks AI and uses signed session identity', async () => {
  const { state, run } = fixture(); state.allowed = false;
  assert.equal((await run(input)).error, 'rate-limited'); assert.equal(state.calls, 0);
  assert.equal(state.lastRateKey, 'quick-listing:owner@example.com');
});
test('single AZN result is returned for review', async () => {
  const { state, run } = fixture(); const result = await run(input);
  assert.equal(result.ok, true); assert.equal(result.item?.title, state.items[0].title); assert.equal(state.calls, 1);
});
test('foreign currency is never silently relabelled AZN', async () => {
  const { state, run } = fixture(); state.items[0].currency = 'USD';
  assert.equal((await run(input)).error, 'currency');
});
test('multiple extracted offers cannot become one draft', async () => {
  const { state, run } = fixture(); state.items.push({ currency: 'AZN', title: 'Başqa kafe' });
  assert.equal((await run(input)).error, 'ambiguous');
});
test('provider failure cannot appear as a successful draft', async () => {
  const { state, run } = fixture(); state.errors = ['provider unavailable'];
  assert.equal((await run(input)).error, 'unavailable');
});
test('photos are attachments: action sends only text to AI and UI states this explicitly', async () => {
  const { state, run } = fixture(); const image = 'data:image/jpeg;base64,NOT_A_REAL_IMAGE';
  assert.equal((await run({ ...input, images: [image] })).ok, true);
  assert.ok(state.lastRequest); assert.equal(state.lastRequest.prompt, input.text);
  assert.ok(!JSON.stringify(state.lastRequest).includes(image));
  const messages = JSON.parse(readFileSync(new URL('../messages/az.json', import.meta.url), 'utf8'));
  assert.match(messages.listingQuick.photoNote, /AI yalnız mətni oxuyur/);
  assert.match(messages.listingQuick.photoNote, /şəkilləri və sənədləri yoxlamır/);
});
