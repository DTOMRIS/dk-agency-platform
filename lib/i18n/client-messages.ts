/**
 * @file lib/i18n/client-messages.ts
 * @purpose TASK-0601: which translation namespaces travel to the browser, and where.
 *
 * Every page used to embed the whole messages file for its language (az ~383 KB, ru ~520 KB of JSON inside
 * the HTML) because the root layouts passed `getMessages()` to NextIntlClientProvider. Most of it is used on
 * a few routes only (toolkit 83 KB, marketinq 52 KB …) or only by server components, which read messages
 * from the request config and never need the client copy.
 *
 * - Root layouts send `globalClientMessages(messages)`: everything except the namespaces below.
 * - A route segment that renders client components with a segment namespace wraps its children in
 *   `<SegmentMessages segment="…">` (components/i18n/SegmentMessages), which adds those namespaces on top.
 * - SERVER_ONLY namespaces are never sent.
 * e2e/client-messages.test.ts walks the import graph and fails when a client component would read a
 * namespace that its route does not receive.
 */

/** URL segment (first path part after the locale) → namespaces its client components need. */
export const SEGMENT_NAMESPACES = {
  toolkit: ['toolkit', 'excelTemplates', 'weekly_actions', 'whatsappTemplates', 'otaReadiness', 'hotelReadiness', 'franchiseReview'],
  tanitim: ['toolkit', 'excelTemplates', 'tanitimPage'],
  franchise: [
    'toolkit',
    'franchiseSaas',
    'franchiseRoi',
    'franchiseRadar',
    'franchise',
    'franchiseReview',
    'franchiseReadiness',
    'franchiseBuyer',
  ],
  marketinq: ['marketinq', 'mqForms'],
  'b2b-panel': ['marketinq', 'mqForms', 'createListing', 'dashboard', 'dashboardFaturalar', 'b2bPages'],
  'ilan-ver': ['createListing'],
  ilanlar: ['createListing', 'devirAssessment'],
  sektor: ['sektorOtel', 'sektorQonaqEvi', 'sektorRestoran', 'sektorKafe'],
  admin: ['salesFollowup', 'dashboard'],
} as const satisfies Record<string, readonly string[]>;

export type MessageSegment = keyof typeof SEGMENT_NAMESPACES;

/** Read only by server components (getTranslations) — never sent to the browser. */
export const SERVER_ONLY_NAMESPACES = ['marketing_tools', 'franchisePillar', 'dashboardInbox', 'blogDetail', 'franchiseV2'] as const;

const NOT_GLOBAL: ReadonlySet<string> = new Set([
  ...Object.values(SEGMENT_NAMESPACES).flat(),
  ...SERVER_ONLY_NAMESPACES,
]);

type Messages = Record<string, unknown>;

// getMessages() returns the same object for the whole request; caching on it keeps one result object, so
// the root and [locale] layouts hand React the same reference and the payload carries it once.
const globalCache = new WeakMap<object, Messages>();
const segmentCache = new WeakMap<object, Map<string, Messages>>();

export function globalClientMessages(messages: Messages): Messages {
  const hit = globalCache.get(messages);
  if (hit) return hit;
  const out: Messages = {};
  for (const [key, value] of Object.entries(messages)) if (!NOT_GLOBAL.has(key)) out[key] = value;
  globalCache.set(messages, out);
  return out;
}

export function segmentClientMessages(messages: Messages, segment: MessageSegment): Messages {
  let bySegment = segmentCache.get(messages);
  if (!bySegment) {
    bySegment = new Map();
    segmentCache.set(messages, bySegment);
  }
  const hit = bySegment.get(segment);
  if (hit) return hit;
  const out: Messages = {};
  for (const key of SEGMENT_NAMESPACES[segment]) if (key in messages) out[key] = messages[key];
  bySegment.set(segment, out);
  return out;
}
