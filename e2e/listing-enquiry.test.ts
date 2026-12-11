/** Offline enquiries: no external DB, SMTP, Telegram or AI. Run with tsx --test. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { listingEnquirySchema } from '../lib/listings/enquiry-schema';
import { contactNotificationPreview } from '../lib/contact/capture';
import { escapeEmailHtml } from '../lib/email/content';

function load(relative: string, modules: Record<string, unknown>) {
  const code = ts.transpileModule(readFileSync(new URL(relative, import.meta.url), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const scope = { exports: {} as Record<string, unknown>, process: { env: { ADMIN_EMAIL: 'admin@example.com' } }, console: { error: () => undefined },
    require: (name: string) => { assert.ok(name in modules, `Unexpected dependency ${name}`); return modules[name]; } };
  runInNewContext(code, scope);
  return scope.exports;
}
const body = { name: 'Buyer', phone: '0501234567', email: 'buyer@example.com', message: 'Please send details.', locale: 'az' };
type Reply = { status: number; payload: Record<string, unknown> };
type Handler = (request: { json: () => Promise<unknown> }, context: { params: Promise<{ id: string }> }) => Promise<Reply>;
function fixture() {
  const ownerEmailColumn = {};
  const state = { available: true, allowed: true, loggedIn: false, plan: 'member', row: {
    id: 42, status: 'showcase_ready', isShowcase: true, title: 'Kafe', trackingCode: 'DK-42', ownerEmail: 'publisher-account@example.com', ownerName: 'Publisher',
  } as Record<string, unknown> | undefined, failNotifications: false, inserts: [] as Record<string, unknown>[],
    emails: [] as Array<{ recipient: string; template: { html?: string }; event: string }>, telegram: 0, projections: [] as Record<string, unknown>[], after: [] as Array<() => Promise<void>> };
  const sendEmail = async (recipient: string, template: { html?: string }, event: string) => {
    state.emails.push({ recipient, template, event });
    if (state.failNotifications) throw new Error('SMTP down');
    return { success: true };
  };
  const notification = load('../lib/listings/enquiry-notification.ts', {
    'next-intl/server': { getTranslations: async () => (key: string) => key },
    '@/lib/email/content': { escapeEmailHtml }, '@/lib/email/templates': { sendEmail },
  });
  const modules: Record<string, unknown> = {
    'drizzle-orm': { and: (...args: unknown[]) => args, eq: (...args: unknown[]) => args, isNull: (value: unknown) => value },
    'next/server': { NextResponse: { json: (payload: Record<string, unknown>, opts?: { status: number }) => ({ payload, status: opts?.status ?? 200 }) }, after: (job: () => Promise<void>) => state.after.push(job) },
    '@/lib/db/schema': { listings: {}, listingLeads: { id: {} }, users: { email: ownerEmailColumn } },
    '@/lib/members/server-session': { getServerMemberSession: async () => ({ loggedIn: state.loggedIn, plan: state.plan }) },
    '@/lib/repositories/listingRepository': { getListingLeadsByListingId: async () => [] },
    '@/lib/analytics/attribution': { attributionLine: () => '' },
    '@/lib/analytics/attribution-server': { readAttribution: () => ({}), recordLeadSource: async () => undefined },
    '@/lib/listings/enquiry-schema': { listingEnquirySchema },
    '@/lib/listings/enquiry-notification': notification,
    '@/lib/email/templates': { sendEmail, emailTemplates: { listingLeadAdmin: () => ({ html: 'admin alert' }) } },
    '@/lib/contact/capture': { contactNotificationPreview },
    '@/lib/utils/rate-limit': { getClientIp: () => '192.0.2.1', checkRateLimit: () => ({ success: state.allowed }), RATE_LIMITS: { leadMessage: {} }, rateLimitExceeded: () => ({ status: 429, payload: { error: 'rate_limit' } }) },
    '@/lib/telegram/notify-owner': { leadButtons: () => [], notifyOwner: async () => { state.telegram++; if (state.failNotifications) throw new Error('Telegram down'); } },
  };
  const db = {
    select: (projection: Record<string, unknown>) => { state.projections.push(projection); return { from: () => ({ leftJoin: () => ({ where: async () => state.row ? [state.row] : [] }) }) }; },
    insert: () => ({ values: (value: Record<string, unknown>) => { state.inserts.push(value); return { returning: async () => [{ id: 123 }] }; } }),
  };
  Object.defineProperty(modules, '@/lib/db', { enumerable: true, get: () => ({ db, get dbAvailable() { return state.available; } }) });
  const route = load('../app/api/listings/[id]/leads/route.ts', modules);
  const post = (value: unknown = body) => (route.POST as Handler)({ json: async () => value }, { params: Promise.resolve({ id: 'DK-42' }) });
  return { state, post, route, ownerEmailColumn };
}
test('schema rejects invalid contact details, empty message, bounds and honeypot', () => {
  for (const value of [null, {}, { ...body, phone: 'javascript:evil' }, { ...body, email: 'bad-email' }, { ...body, message: ' ' },
    { ...body, name: 'x'.repeat(151) }, { ...body, message: 'x'.repeat(2001) }, { ...body, phone: '1'.repeat(31) },
    { ...body, email: `${'x'.repeat(250)}@example.com` }, { ...body, website: 'https://spam.example' }]) {
    assert.equal(listingEnquirySchema.safeParse(value).success, false);
  }
  assert.equal(listingEnquirySchema.parse(body).phone, '+994501234567');
});
test('malformed JSON and invalid body return 400 before writes', async () => {
  const { route, state, post } = fixture();
  const result = await (route.POST as Handler)({ json: async () => { throw new Error('bad json'); } }, { params: Promise.resolve({ id: '42' }) });
  assert.equal(result.status, 400); assert.equal((await post({ ...body, website: 'spam' })).status, 400);
  assert.equal(state.inserts.length, 0); assert.equal(state.after.length, 0);
});
test('unavailable DB and rate limit never write or notify', async () => {
  const { state, post } = fixture(); state.available = false;
  assert.equal((await post()).status, 503); state.available = true; state.allowed = false;
  assert.equal((await post()).status, 429); assert.equal(state.inserts.length, 0); assert.equal(state.after.length, 0);
});
test('missing, draft, sold and nonshowcase listings reject enquiries', async () => {
  for (const scenario of ['missing', 'draft', 'sold', 'nonshowcase']) {
    const { state, post } = fixture();
    if (scenario === 'missing') state.row = undefined;
    else if (scenario === 'nonshowcase') state.row!.isShowcase = false;
    else state.row!.status = scenario;
    assert.equal((await post()).status, 404, scenario); assert.equal(state.inserts.length, 0); assert.equal(state.after.length, 0);
  }
});
test('saved inquiry returns only receipt; notifications target owning user and admin separately', async () => {
  const { state, post, ownerEmailColumn } = fixture();
  const result = await post({ ...body, recipient: 'attacker@example.com', ownerEmail: 'attacker@example.com', message: '<script>alert(1)</script>' });
  assert.equal(result.status, 201); assert.deepEqual(Object.keys(result.payload).sort(), ['id', 'source', 'success']);
  assert.equal(state.inserts.length, 1); assert.equal(state.inserts[0].phone, '+994501234567');
  assert.equal(state.projections[0].ownerEmail, ownerEmailColumn); assert.equal(state.emails.length, 0);
  await state.after[0]();
  assert.equal(state.telegram, 1);
  assert.equal(state.emails.find(email => email.event === 'listing_enquiry_owner')?.recipient, 'publisher-account@example.com');
  assert.equal(state.emails.find(email => email.event === 'listing_enquiry_admin')?.recipient, 'admin@example.com');
  assert.ok(!state.emails.some(email => email.recipient === 'attacker@example.com'));
  const html = state.emails.find(email => email.event === 'listing_enquiry_owner')!.template.html!;
  assert.ok(html.includes('&lt;script&gt;')); assert.ok(!html.includes('<script>'));
});
test('SMTP and Telegram failure cannot erase saved inquiry or reject receipt', async () => {
  const { state, post } = fixture(); state.failNotifications = true;
  assert.equal((await post()).status, 201); await state.after[0](); assert.equal(state.inserts.length, 1);
});
test('anonymous and ordinary members cannot GET private enquiry list', async () => {
  const { route, state } = fixture(); const get = route.GET as Handler;
  assert.equal((await get({ json: async () => ({}) }, { params: Promise.resolve({ id: '42' }) })).status, 403);
  state.loggedIn = true;
  assert.equal((await get({ json: async () => ({}) }, { params: Promise.resolve({ id: '42' }) })).status, 403);
});
