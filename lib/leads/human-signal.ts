/**
 * @file lib/leads/human-signal.ts
 * @purpose TASK-0600: WhatsApp clicks are counted only when the page saw a person.
 *
 * TASK-0591 stopped crawlers that request /api/leads/whatsapp directly. What was left (18–19.12: 19 rows a
 * night, the last thing waking Neon) are headless browsers that load a page and click every WhatsApp link,
 * often several within the same minute and seconds after the page loaded. The only way to that redirect on
 * the public site is the WhatsApp link inside MessageFormModal; when it is clicked, the modal checks how the
 * page was used and adds `hs=1` to the link. The redirect works for everyone — only the counting (`leads`
 * row + lead-source record) needs the signal. Without JavaScript a click is not counted (it still works).
 */

/** Query parameter the modal adds to the redirect link. */
export const HUMAN_SIGNAL_PARAM = 'hs';

export type InteractionStats = {
  /** ms since the page (this JS context) started. */
  pageMs: number;
  /** ms since the message form opened. */
  modalMs: number;
  pointerMoves: number;
  scrolls: number;
  touches: number;
  keys: number;
};

/** Minimums a person meets without noticing; a script that clicks every link at once does not. */
export const HUMAN_RULES = { minPageMs: 4000, minModalMs: 1200, minPointerMoves: 5 } as const;

export function looksHuman(s: InteractionStats): boolean {
  if (s.pageMs < HUMAN_RULES.minPageMs || s.modalMs < HUMAN_RULES.minModalMs) return false;
  return s.touches > 0 || s.keys > 0 || s.scrolls > 0 || s.pointerMoves >= HUMAN_RULES.minPointerMoves;
}

/** The redirect href with `hs=1` when the click looks human, otherwise unchanged. */
export function withHumanSignal(href: string, human: boolean): string {
  if (!human) return href;
  try {
    const url = new URL(href, 'https://dkagency.com.tr');
    url.searchParams.set(HUMAN_SIGNAL_PARAM, '1');
    return `${url.pathname}${url.search}`;
  } catch {
    return href;
  }
}

export function hasHumanSignal(params: URLSearchParams): boolean {
  return params.get(HUMAN_SIGNAL_PARAM) === '1';
}
