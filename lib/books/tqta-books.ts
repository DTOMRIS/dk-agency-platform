/** TASK-0581: catalog checked at https://tqta.az/kitablar on 2026-12-11.
 * Management promotions say “31 yanvara qədər” without a year: link to live pricing,
 * rather than inventing an expiry or freezing a temporary offer. Reading stays on TQTA.
 */
export const TQTA_BOOKS_URL = 'https://tqta.az/kitablar';
export type TqtaBookKey = 'novbeLiderliyi' | 'restoranIdareetmesi' | 'barista' | 'ofisiant' | 'ozRestoranin' | 'markaniCoxalt';
export type TqtaBook = { key: TqtaBookKey; title: string; slug: string; lessons: number; forOwners: boolean;
  price: number | null; referencePrice?: number; sample: string; cover: string };
export const TQTA_BOOKS: readonly TqtaBook[] = [
  { key: 'markaniCoxalt', title: 'Markanı çoxalt', slug: 'markani-coxalt', lessons: 52, forOwners: true, price: 99, sample: 'fr-101', cover: '/images/books/markani-coxalt.webp' },
  { key: 'ozRestoranin', title: 'Öz kafeni və restoranını aç', slug: 'oz-kafeni-ve-restoranini-ac', lessons: 49, forOwners: true, price: 99, sample: 'rk-101', cover: '/images/books/oz-kafeni-ve-restoranini-ac.webp' },
  { key: 'novbeLiderliyi', title: 'Növbə liderliyi', slug: 'novbe-liderliyi', lessons: 22, forOwners: true, price: null, referencePrice: 59, sample: 'nl-01', cover: '/images/books/novbe-liderliyi.webp' },
  { key: 'restoranIdareetmesi', title: 'Restoran idarəetməsi', slug: 'restoran-idareetmesi', lessons: 44, forOwners: true, price: null, referencePrice: 59, sample: 'rm-01', cover: '/images/books/restoran-idareetmesi.webp' },
  { key: 'barista', title: 'Barista', slug: 'barista', lessons: 62, forOwners: false, price: 59, sample: 'ba-001', cover: '/images/books/barista.webp' },
  { key: 'ofisiant', title: 'Ofisiant', slug: 'ofisiant', lessons: 50, forOwners: false, price: 59, sample: 'gs-001', cover: '/images/books/ofisiant.webp' },
];
export function tqtaBookUrl(book: TqtaBook): string { return `${TQTA_BOOKS_URL}/${book.slug}`; }
export function tqtaBookSampleUrl(book: TqtaBook): string { return `https://tqta.az/kitab/${book.sample}`; }
/** Deterministic recommendation; no claim of personalised AI matching. */
export function recommendedBook(context = ''): TqtaBook | undefined {
  const text = context.toLowerCase();
  const key: TqtaBookKey | undefined = /franchise|françayz|françbuk|franchbook|franchise-readiness|markanı çoxalt/.test(text) ? 'markaniCoxalt'
    : /barista|qəhvə|coffee|kahve|kofe/.test(text) ? 'barista'
    : /ofisiant|servis|service|waiter/.test(text) ? 'ofisiant'
    : /növbə|novbe|shift|personel|staff|lider|komanda/.test(text) ? 'novbeLiderliyi'
    : /devir|açılış|acilis|açmaq|acmaq|checklist|insaat|basabas|sifirdan|sıfırdan|acarken/.test(text) ? 'ozRestoranin'
    : /food.cost|pnl|mənfəət|menfeet|profit|restoran|idarə|idare/.test(text) ? 'restoranIdareetmesi' : undefined;
  return TQTA_BOOKS.find(book => book.key === key);
}
