/**
 * TASK-0592: related news picked from the published index (newest first) — same order rules as the old query.
 * Run with: npx tsx e2e/news-related-pick.test.ts — exits 0 on success, 1 on failure.
 */
import { pickRelatedNews } from '../lib/news/related';

let failed = 0;
function check(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) failed += 1;
  process.stdout.write(`${ok ? 'PASS' : 'FAIL'} ${name}${ok ? '' : ` — got ${JSON.stringify(actual)}`}\n`);
}

// newest first, as the index query orders it
const rows = [
  { id: 10, category: 'finance' },
  { id: 9, category: 'market' },
  { id: 8, category: 'finance' },
  { id: 7, category: 'finance' },
  { id: 6, category: 'growth' },
  { id: 5, category: 'market' },
];
const ids = (r: { id: number }[]) => r.map((x) => x.id);

check('same category first, article itself excluded', ids(pickRelatedNews(rows, 8, 'finance', 2)), [10, 7]);
check('filled with newest of other categories', ids(pickRelatedNews(rows, 8, 'finance', 4)), [10, 7, 9, 6]);
check('no duplicates when filling', new Set(ids(pickRelatedNews(rows, 10, 'finance', 8))).size, 5);
check('unknown article id still works', ids(pickRelatedNews(rows, 999, 'growth', 3)), [6, 10, 9]);
check('empty index', pickRelatedNews([], 1, 'finance'), []);

process.exit(failed ? 1 : 0);
