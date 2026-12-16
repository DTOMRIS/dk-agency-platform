/**
 * TASK-0529: the WhatsApp redirect (/api/leads/whatsapp) appends «Kod: DK-XXXX» to the pre-filled text.
 * The owner sees the same code in the chat on his phone, so admin lists show it to match the two.
 */
export function extractRefCode(prefillText: string | null | undefined): string | null {
  const match = prefillText?.match(/Kod:\s*(DK-[A-Z0-9]{4})/);
  return match ? match[1] : null;
}

/**
 * TASK-0530: crawlers and link-preview fetchers follow the WhatsApp/Telegram links (the float is on every
 * page now) — they must not become «clicks» or ping the owner.
 */
export function isBotUserAgent(ua: string | null | undefined): boolean {
  if (!ua) return true;
  // Preview fetchers: «TelegramBot», «Discordbot» (→ bot), «WhatsApp/2.x» (starts with it). Real people in the
  // Telegram / WhatsApp in-app browsers send a normal browser UA and are still counted.
  // TASK-0591: + headless browsers, link-preview fetchers and plain HTTP clients.
  return /^whatsapp\/|bot|crawl|spider|slurp|facebookexternalhit|embedly|curl|wget|python-requests|lighthouse|headless|preview|phantomjs|puppeteer|playwright|selenium|scrapy|httpclient|okhttp|axios|node-fetch|go-http-client|java\/|libwww|feedfetcher/i.test(ua);
}

interface HeaderReader {
  get(name: string): string | null;
}

/**
 * TASK-0591 (Neon, 16.11–16.12: 1934 «clicks», 99% desktop, a fresh IP each, 1/3 at night in Baku): the bots
 * send ordinary browser user agents, so the UA test above does not catch them. What they do not have is a click
 * on one of our pages. A browser that follows our own link sends `Sec-Fetch-Site: same-origin` — also when the
 * link has `noreferrer` — while a fetcher that requests the URL straight away sends `none` or no header at all.
 * Browsers without Fetch Metadata (very old) fall back to the Referer, which must be one of our pages.
 * Prefetches and a Referer that is an API route (the redirect fetching itself) are never a click.
 */
export function isOwnSiteClick(headers: HeaderReader): boolean {
  if (headers.get('sec-purpose')?.includes('prefetch') || headers.get('purpose') === 'prefetch') return false;

  const referer = headers.get('referer');
  let refUrl: URL | null = null;
  if (referer) {
    try {
      refUrl = new URL(referer);
    } catch {
      return false;
    }
    if (refUrl.pathname.startsWith('/api/')) return false;
  }

  const site = headers.get('sec-fetch-site');
  if (site) return site === 'same-origin';

  if (!refUrl) return false;
  const hosts = [headers.get('x-forwarded-host'), headers.get('host')]
    .flatMap((h) => (h ? h.split(',') : []))
    .map((h) => h.trim().toLowerCase())
    .filter(Boolean);
  return hosts.includes(refUrl.host.toLowerCase());
}
