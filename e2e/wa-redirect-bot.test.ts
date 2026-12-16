/**
 * TASK-0591: the WhatsApp redirect counts only real clicks on our own pages.
 * Offline, no DB. Run with: npx tsx e2e/wa-redirect-bot.test.ts — exits 0 on success, 1 on failure.
 */
import { isBotUserAgent, isOwnSiteClick } from '../lib/leads/ref-code';

const h = (o: Record<string, string>) => ({ get: (n: string) => o[n.toLowerCase()] ?? null });
const CHROME = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36';
let failed = 0;
function check(name: string, ok: boolean) {
  if (!ok) failed += 1;
  process.stdout.write(`${ok ? 'PASS' : 'FAIL'} ${name}\n`);
}

check('ua: normal Chrome is human', !isBotUserAgent(CHROME));
check('ua: HeadlessChrome is bot', isBotUserAgent('Mozilla/5.0 HeadlessChrome/120.0.0.0 Safari/537.36'));
check('ua: facebookexternalhit is bot', isBotUserAgent('facebookexternalhit/1.1'));
check('ua: Slack preview is bot', isBotUserAgent('Slackbot-LinkExpanding 1.0'));
check('ua: empty is bot', isBotUserAgent(null));

check('click from our page (same-origin, noreferrer)', isOwnSiteClick(h({ 'sec-fetch-site': 'same-origin' })));
check('click from our page (same-origin + referer)', isOwnSiteClick(h({ 'sec-fetch-site': 'same-origin', referer: 'https://dkagency.com.tr/' })));
check('direct fetch (none)', !isOwnSiteClick(h({ 'sec-fetch-site': 'none' })));
check('link from another site', !isOwnSiteClick(h({ 'sec-fetch-site': 'cross-site', referer: 'https://evil.example/' })));
check('no headers at all (scraper)', !isOwnSiteClick(h({})));
check('spoofed referer, no fetch metadata, other host', !isOwnSiteClick(h({ referer: 'https://dkagency.com.tr/', host: 'localhost:3000' })));
check('old browser: referer = our host', isOwnSiteClick(h({ referer: 'https://dkagency.com.tr/blog/x', host: 'dkagency.com.tr' })));
check('old browser: x-forwarded-host', isOwnSiteClick(h({ referer: 'https://dkagency.com.tr/', 'x-forwarded-host': 'dkagency.com.tr', host: '127.0.0.1:3000' })));
check('referer is the redirect itself', !isOwnSiteClick(h({ 'sec-fetch-site': 'same-origin', referer: 'https://dkagency.com.tr/api/leads/whatsapp?text=x' })));
check('prefetch', !isOwnSiteClick(h({ 'sec-fetch-site': 'same-origin', 'sec-purpose': 'prefetch' })));
check('broken referer', !isOwnSiteClick(h({ 'sec-fetch-site': 'same-origin', referer: 'not a url' })));

process.exit(failed ? 1 : 0);
