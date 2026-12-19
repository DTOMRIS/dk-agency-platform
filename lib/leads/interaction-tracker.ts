/**
 * @file lib/leads/interaction-tracker.ts
 * @purpose TASK-0600: counts page interactions for `looksHuman` (lib/leads/human-signal). Browser only; one set
 *          of passive listeners per page, nothing is stored or sent — only the yes/no reaches the redirect.
 */

import type { InteractionStats } from './human-signal';

type Counts = Omit<InteractionStats, 'pageMs' | 'modalMs'>;

let counts: Counts | null = null;

export function startInteractionTracking(): void {
  if (counts || typeof window === 'undefined') return;
  const c: Counts = { pointerMoves: 0, scrolls: 0, touches: 0, keys: 0 };
  counts = c;
  const opts = { passive: true, capture: true } as const;
  window.addEventListener('pointermove', () => { c.pointerMoves += 1; }, opts);
  window.addEventListener('scroll', () => { c.scrolls += 1; }, opts);
  window.addEventListener('touchstart', () => { c.touches += 1; }, opts);
  window.addEventListener('keydown', () => { c.keys += 1; }, opts);
}

/** Current stats; `modalOpenedAt` is a `performance.now()` value. */
export function interactionStats(modalOpenedAt: number): InteractionStats {
  const now = typeof performance === 'undefined' ? 0 : performance.now();
  const c = counts ?? { pointerMoves: 0, scrolls: 0, touches: 0, keys: 0 };
  return { pageMs: now, modalMs: modalOpenedAt > 0 ? now - modalOpenedAt : 0, ...c };
}
