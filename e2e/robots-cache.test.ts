/**
 * TASK-0574: robots blocks GoogleOther only; Googlebot, `*` and the AI answer engines stay allowed.
 * The public data cache lives 24 h (writes expire it by tag).
 * Run with: npx tsx e2e/robots-cache.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';

async function main() {
  const robotsMod = await import('../app/robots');
  const robots = (robotsMod.default ?? (robotsMod as unknown as { default: { default: () => unknown } }).default.default) as () => {
    rules: { userAgent: string | string[]; allow?: string; disallow?: string | string[] }[];
  };
  const { rules } = robots();
  const agents = (r: { userAgent: string | string[] }) => (Array.isArray(r.userAgent) ? r.userAgent : [r.userAgent]);
  const blocked = rules.filter((r) => r.disallow === '/');
  assert.equal(blocked.length, 1);
  assert.deepEqual(agents(blocked[0]), ['GoogleOther', 'GoogleOther-Image', 'GoogleOther-Video']);
  for (const ua of ['*', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot']) {
    const rule = rules.find((r) => agents(r).includes(ua));
    assert.ok(rule, ua);
    assert.equal(rule.allow, '/', `${ua} allowed`);
  }
  assert.ok(!rules.some((r) => agents(r).includes('Googlebot') && r.disallow === '/'), 'Googlebot not blocked');

  const cacheMod = await import('../lib/cache/public-cache');
  const seconds = cacheMod.PUBLIC_CACHE_SECONDS ?? (cacheMod as unknown as { default: { PUBLIC_CACHE_SECONDS: number } }).default.PUBLIC_CACHE_SECONDS;
  assert.equal(seconds, 86_400);
  console.log('robots-cache: OK (GoogleOther blocked, search + AI crawlers allowed, public cache 24 h)');
}

main().catch((err) => { console.error(err); process.exit(1); });
