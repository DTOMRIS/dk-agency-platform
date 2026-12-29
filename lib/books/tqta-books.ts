/** TASK-0581: catalog checked at https://tqta.az/kitablar on 2026-12-11; TASK-0594 re-checked 2026-12-18 (author,
 * publisher, «Öz kafeni» 50 fəsil); TASK-0595 2026-12-19: «Öz kafeni» 56 fəsil after Bölmə 0 (6 new chapters)
 * was published — book, source and tqta.az agree.
 * TASK-0608 2026-12-29: + Masanı doldur, Pizza and 11 pocket books; counts, prices and samples read on tqta.az.
 * Management promotions say “31 yanvara qədər” without a year: link to live pricing,
 * rather than inventing an expiry or freezing a temporary offer. Reading stays on TQTA.
 */
export const TQTA_BOOKS_URL = 'https://tqta.az/kitablar';
export type TqtaBookKey = 'novbeLiderliyi' | 'restoranIdareetmesi' | 'barista' | 'ofisiant' | 'ozRestoranin' | 'markaniCoxalt'
  | 'masaniDoldur' | 'pizza' | 'cibBaliq' | 'cibEt' | 'cibPlov' | 'cibDusbere' | 'cibKartof' | 'cibToyuq' | 'cibSorba' | 'cibDolma' | 'cibBicaq' | 'cibBulyon' | 'cibPaxlalilar';
export type TqtaBook = { key: TqtaBookKey; title: string; slug: string; lessons: number; forOwners: boolean;
  price: number | null; referencePrice?: number; sample: string; cover: string;
  /** TASK-0608: number on the cover of a pocket book («Cib kitabı 6»); set only for pocket books. */
  pocketNo?: number };
export const TQTA_BOOKS: readonly TqtaBook[] = [
  { key: 'markaniCoxalt', title: 'Markanı çoxalt', slug: 'markani-coxalt', lessons: 52, forOwners: true, price: 99, sample: 'fr-101', cover: '/images/books/markani-coxalt.webp' },
  { key: 'ozRestoranin', title: 'Öz kafeni və restoranını aç', slug: 'oz-kafeni-ve-restoranini-ac', lessons: 56, forOwners: true, price: 99, sample: 'rk-101', cover: '/images/books/oz-kafeni-ve-restoranini-ac.webp' },
  { key: 'masaniDoldur', title: 'Masanı doldur', slug: 'masani-doldur', lessons: 56, forOwners: true, price: 49.9, sample: 'mk-101', cover: '/images/books/masani-doldur.webp' },
  { key: 'novbeLiderliyi', title: 'Növbə liderliyi', slug: 'novbe-liderliyi', lessons: 22, forOwners: true, price: null, referencePrice: 59, sample: 'nl-01', cover: '/images/books/novbe-liderliyi.webp' },
  { key: 'restoranIdareetmesi', title: 'Restoran idarəetməsi', slug: 'restoran-idareetmesi', lessons: 44, forOwners: true, price: null, referencePrice: 59, sample: 'rm-01', cover: '/images/books/restoran-idareetmesi.webp' },
  { key: 'barista', title: 'Barista', slug: 'barista', lessons: 62, forOwners: false, price: 59, sample: 'ba-001', cover: '/images/books/barista.webp' },
  { key: 'ofisiant', title: 'Ofisiant', slug: 'ofisiant', lessons: 50, forOwners: false, price: 59, sample: 'gs-001', cover: '/images/books/ofisiant.webp' },
  { key: 'pizza', title: 'Pizza, pidə və lahmacun', slug: 'pizza-pide-lahmacun', lessons: 97, forOwners: false, price: 49.9, sample: 'pz-101', cover: '/images/books/pizza-pide-lahmacun.webp' },
  // TASK-0608: pocket books, 3.99 AZN each
  { key: 'cibEt', title: 'Ət', slug: 'cib-et', lessons: 8, forOwners: false, price: 3.99, sample: 'cet-01', cover: '/images/books/cib-et.webp', pocketNo: 4 },
  { key: 'cibToyuq', title: 'Toyuq', slug: 'cib-toyuq', lessons: 8, forOwners: false, price: 3.99, sample: 'cto-01', cover: '/images/books/cib-toyuq.webp', pocketNo: 5 },
  { key: 'cibBaliq', title: 'Balıq', slug: 'cib-baliq', lessons: 8, forOwners: false, price: 3.99, sample: 'cba-01', cover: '/images/books/cib-baliq.webp', pocketNo: 6 },
  { key: 'cibBicaq', title: 'Bıçaq', slug: 'cib-bicaq', lessons: 8, forOwners: false, price: 3.99, sample: 'cbi-01', cover: '/images/books/cib-bicaq.webp', pocketNo: 8 },
  { key: 'cibBulyon', title: 'Bulyon və sous', slug: 'cib-bulyon', lessons: 8, forOwners: false, price: 3.99, sample: 'cbu-01', cover: '/images/books/cib-bulyon.webp', pocketNo: 9 },
  { key: 'cibSorba', title: 'Şorba', slug: 'cib-sorba', lessons: 8, forOwners: false, price: 3.99, sample: 'cso-01', cover: '/images/books/cib-sorba.webp', pocketNo: 10 },
  { key: 'cibPlov', title: 'Plov', slug: 'cib-plov', lessons: 8, forOwners: false, price: 3.99, sample: 'cpl-01', cover: '/images/books/cib-plov.webp', pocketNo: 11 },
  { key: 'cibKartof', title: 'Kartof', slug: 'cib-kartof', lessons: 12, forOwners: false, price: 3.99, sample: 'cka-01', cover: '/images/books/cib-kartof.webp', pocketNo: 12 },
  { key: 'cibDusbere', title: 'Düşbərə', slug: 'cib-dusbere', lessons: 8, forOwners: false, price: 3.99, sample: 'cdu-01', cover: '/images/books/cib-dusbere.webp', pocketNo: 13 },
  { key: 'cibDolma', title: 'Dolma', slug: 'cib-dolma', lessons: 8, forOwners: false, price: 3.99, sample: 'cdo-01', cover: '/images/books/cib-dolma.webp', pocketNo: 15 },
  { key: 'cibPaxlalilar', title: 'Paxlalılar', slug: 'cib-paxlalilar', lessons: 10, forOwners: false, price: 3.99, sample: 'cpx-01', cover: '/images/books/cib-paxlalilar.webp', pocketNo: 22 },
];
/** TASK-0594: as printed on every tqta.az book page: «Müəllif: Doğan Tomris · Nəşriyyat: TQTA», «Satıcı: TQTA». */
export const TQTA_BOOK_AUTHOR = 'Doğan Tomris';
export const TQTA_BOOK_PUBLISHER = 'TQTA';
export const TQTA_SITE_URL = 'https://tqta.az';
/** TASK-0594: visible FAQ on /kitablar (booksPage.faq.q1…a5); the same keys feed its FAQPage JSON-LD. */
export const BOOKS_FAQ_KEYS = ['1', '2', '3', '4', '5'] as const;
/** TASK-0608: part of the TQTA courses, not sold separately; shown with their covers in the course block. */
export const TQTA_COURSE_BOOKS = [
  { title: 'Aşpazlıq', cover: '/images/books/aspazliq.webp' },
  { title: 'Pastacılıq', cover: '/images/books/pastaciliq.webp' },
] as const;
const CHAPTER_BOOKS: readonly TqtaBookKey[] = ['ozRestoranin', 'markaniCoxalt', 'masaniDoldur'];
/** Units as printed on tqta.az: chapters (fəsil), sections of a pocket book (bölmə), lessons (dərs). */
export function tqtaBookUnit(book: TqtaBook): 'chapters' | 'sections' | 'lessons' {
  if (book.pocketNo) return 'sections';
  return CHAPTER_BOOKS.includes(book.key) ? 'chapters' : 'lessons';
}
/** 99 → «99», 49.9 → «49,90» (decimal point in English). */
export function tqtaPrice(price: number, locale = 'az'): string {
  if (Number.isInteger(price)) return String(price);
  return locale === 'en' ? price.toFixed(2) : price.toFixed(2).replace('.', ',');
}
export function tqtaBookUrl(book: TqtaBook): string { return `${TQTA_BOOKS_URL}/${book.slug}`; }
export function tqtaBookSampleUrl(book: TqtaBook): string { return `https://tqta.az/kitab/${book.sample}`; }
/** Deterministic recommendation; no claim of personalised AI matching. */
export function recommendedBook(context = ''): TqtaBook | undefined {
  const text = context.toLowerCase();
  const key: TqtaBookKey | undefined = /franchise|françayz|françbuk|franchbook|franchise-readiness|markanı çoxalt/.test(text) ? 'markaniCoxalt'
    : /pizza|pidə|lahmacun/.test(text) ? 'pizza'
    : /marketinq|marketing|pazarlama|reklam|instagram|маркетинг/.test(text) ? 'masaniDoldur'
    : /barista|qəhvə|coffee|kahve|kofe/.test(text) ? 'barista'
    : /ofisiant|servis|service|waiter/.test(text) ? 'ofisiant'
    : /növbə|novbe|shift|personel|staff|lider|komanda/.test(text) ? 'novbeLiderliyi'
    : /devir|açılış|acilis|açmaq|acmaq|checklist|insaat|basabas|sifirdan|sıfırdan|acarken/.test(text) ? 'ozRestoranin'
    : /food.cost|pnl|mənfəət|menfeet|profit|restoran|idarə|idare/.test(text) ? 'restoranIdareetmesi' : undefined;
  return TQTA_BOOKS.find(book => book.key === key);
}
