/**
 * TASK-0604: the story shown in the home page book card (components/home/v2/BookStoryCard).
 * New article in the «Bağlanan qapılar» series → change `slug` here and `homeBooks.story` in messages/*.json.
 * The slug must be a PUBLISHED post, otherwise the card leads to a 404.
 */
import type { TqtaBookKey } from './tqta-books';

export const BOOK_STORY: { slug: string; bookKey: TqtaBookKey } = {
  slug: 'kafe-acmaq-icare-muqavilesi-uc-aylik-bildiris',
  bookKey: 'ozRestoranin',
};

export const BOOK_STORY_DISMISS_DAYS = 14;

/** `dismissedAt` = epoch ms of the last «×», 0 when never closed. */
export function bookStoryDismissed(dismissedAt: number, now: number): boolean {
  return dismissedAt > 0 && now - dismissedAt < BOOK_STORY_DISMISS_DAYS * 86_400_000;
}
