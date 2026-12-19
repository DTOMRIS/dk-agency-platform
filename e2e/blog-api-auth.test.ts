/**
 * TASK-0599: GET /api/blog serves only published posts without an admin session; any other status (draft,
 * archived, all) goes through requireApiAdmin. The public detail query is published-only (TASK-0593).
 * Run with: npx tsx e2e/blog-api-auth.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(__dirname, '..');
const read = (p: string) => readFileSync(path.join(root, p), 'utf8');

function main() {
  const route = read('app/api/blog/route.ts');
  const get = route.slice(route.indexOf('export async function GET'), route.indexOf('export async function POST'));
  const guardAt = get.indexOf('requireApiAdmin()');
  const queryAt = get.indexOf('getBlogPostsFromDb(');
  assert.ok(/if \(status !== 'published'\)/.test(get), 'non-published statuses must be gated');
  assert.ok(guardAt > 0 && guardAt < queryAt, 'the admin guard must run before the DB query');

  const repo = read('lib/db/blog-repository.ts');
  const detail = repo.slice(repo.indexOf('async function queryBlogPostDetail'));
  assert.match(detail.slice(0, 1500), /eq\(blogPosts\.status, 'published'\)/, 'public detail stays published-only');

  // The dashboard list is the only caller that asks for other statuses, and it runs behind the admin layout.
  assert.match(read('app/dashboard/blog/page.tsx'), /\/api\/blog\?status=all/);
  console.log('blog-api-auth: OK (drafts need admin; public detail published-only)');
}

main();
