/**
 * TASK-0575: TQTA books sold through DK (owner 2026-12-06). Source of truth for titles, lesson counts and the
 * price is tqta.az/kitablar (checked 2026-12-06): four books on sale, 59 AZN each, read online on tqta.az
 * (not a paper copy), later editions free. Payment for now: cash or card-to-card, ordered over WhatsApp.
 * Book names are product names and stay in Azerbaijani in every locale; descriptions are in messages
 * (`booksPage.items.<key>`).
 */
export const TQTA_BOOKS_URL = 'https://tqta.az/kitablar';
export const TQTA_BOOK_PRICE_AZN = 59;

export type TqtaBook = {
  key: 'novbeLiderliyi' | 'restoranIdareetmesi' | 'barista' | 'ofisiant';
  title: string;
  slug: string;
  lessons: number;
  /** Restaurant-management books first: they fit DK's owner/manager audience. */
  forOwners: boolean;
};

export const TQTA_BOOKS: readonly TqtaBook[] = [
  { key: 'novbeLiderliyi', title: 'Növbə liderliyi', slug: 'novbe-liderliyi', lessons: 22, forOwners: true },
  { key: 'restoranIdareetmesi', title: 'Restoran idarəetməsi', slug: 'restoran-idareetmesi', lessons: 44, forOwners: true },
  { key: 'barista', title: 'Barista', slug: 'barista', lessons: 62, forOwners: false },
  { key: 'ofisiant', title: 'Ofisiant', slug: 'ofisiant', lessons: 50, forOwners: false },
];

export function tqtaBookUrl(book: TqtaBook): string {
  return `${TQTA_BOOKS_URL}/${book.slug}`;
}
