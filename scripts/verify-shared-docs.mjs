#!/usr/bin/env node
/**
 * verify-shared-docs (TASK-0606, L-071) — a PR must not touch the files every other PR also touches.
 *
 * Why: #602 and #609 both conflicted in SYSTEM-MAP.md and docs/DEVLOG.md. Every PR rewrote the
 * map header (date · branch · sha) and inserted its note at the same line of the journals.
 *   - generated files → refreshed on main by the weekly bot (.github/workflows/state-snapshot.yml)
 *   - journals → closed archives; the note goes to the PR's own card, docs/tasks/TASK-XXXX.md
 *
 * Usage: --staged (pre-commit) | --range <gitRange> (CI). Exit 1 = a shared file is in the change.
 */
import { execFileSync } from 'node:child_process';

const GENERATED = ['docs/STATE.md', 'docs/SYSTEM-AUDIT.md', 'docs/ARCHITECTURE/SYSTEM-MAP.md'];
const ARCHIVED = ['CHANGELOG.md', 'DEVLOG.md', 'docs/CHANGELOG.md', 'docs/DEVLOG.md'];

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

/** While a merge is being concluded, main's own updates are staged too — they are not this PR's edits. */
function isMerging() {
  try {
    git('rev-parse', '--verify', '--quiet', 'MERGE_HEAD');
    return true;
  } catch {
    return false;
  }
}

const rangeAt = process.argv.indexOf('--range');
const range = rangeAt > -1 ? process.argv[rangeAt + 1] : null;
const staged = process.argv.includes('--staged');
if (!staged && !range) {
  console.error('[verify-shared-docs] Provide --staged or --range <gitRange>');
  process.exit(1);
}

if (staged && isMerging()) {
  console.log('[verify-shared-docs] Merge in progress. Skipped.');
  process.exit(0);
}

const changed = git('diff', '--name-only', ...(staged ? ['--cached'] : [range])).split('\n');
const generated = changed.filter((f) => GENERATED.includes(f));
const archived = changed.filter((f) => ARCHIVED.includes(f));

if (generated.length || archived.length) {
  console.error('[verify-shared-docs] Bu fayllar PR-da dəyişmir (hər PR eyni sətrə yazanda konflikt yaranır, L-071):');
  for (const f of generated) console.error(`  - ${f} → main-də həftəlik bot yeniləyir`);
  for (const f of archived) console.error(`  - ${f} → arxivdir; qeydi docs/tasks/TASK-XXXX.md kartına yaz`);
  console.error(`Geri qaytar: git checkout origin/main -- ${[...generated, ...archived].join(' ')}`);
  process.exit(1);
}
console.log('[verify-shared-docs] OK');
