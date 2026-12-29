/**
 * TASK-0594: machine-readable facts about the TQTA books shown on /kitablar — JSON-LD for search / answer engines
 * and the «Kitablar» block of /llms.txt. Everything comes from lib/books/tqta-books.ts (checked on tqta.az); a book
 * without a fixed price (time-limited promotion) gets no Offer rather than a guessed one.
 */
import { FOUNDER_ID, SITE_URL, localeUrl, type JsonLd } from '@/lib/seo/structured-data';
import {
  TQTA_BOOKS,
  TQTA_BOOK_AUTHOR,
  TQTA_BOOK_PUBLISHER,
  TQTA_SITE_URL,
  tqtaBookUrl,
  tqtaPrice,
  type TqtaBook,
} from '@/lib/books/tqta-books';

export const BOOKS_PATH = '/kitablar';

export type BookCopy = { sub: string; audience: string };

const PUBLISHER_NODE = { '@type': 'Organization', name: TQTA_BOOK_PUBLISHER, url: TQTA_SITE_URL };

export function bookNode(book: TqtaBook, copy: BookCopy): JsonLd {
  return {
    '@type': 'Book',
    '@id': `${tqtaBookUrl(book)}#book`,
    name: book.title,
    alternativeHeadline: copy.sub,
    description: `${copy.sub}. ${copy.audience}`,
    url: tqtaBookUrl(book),
    image: `${SITE_URL}${book.cover}`,
    inLanguage: 'az',
    bookFormat: 'https://schema.org/EBook',
    author: { '@type': 'Person', '@id': FOUNDER_ID, name: TQTA_BOOK_AUTHOR },
    publisher: PUBLISHER_NODE,
    audience: { '@type': 'Audience', audienceType: copy.audience },
    offers:
      book.price === null
        ? undefined
        : {
            '@type': 'Offer',
            price: book.price.toFixed(2),
            priceCurrency: 'AZN',
            availability: 'https://schema.org/InStock',
            url: tqtaBookUrl(book),
            seller: PUBLISHER_NODE,
          },
  };
}

/** ItemList of every book, linked to the /kitablar page in the given locale. */
export function booksItemListNode(
  locale: string,
  name: string,
  copy: (book: TqtaBook) => BookCopy
): JsonLd {
  const pageUrl = localeUrl(locale, BOOKS_PATH);
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#books`,
    name,
    url: pageUrl,
    numberOfItems: TQTA_BOOKS.length,
    itemListElement: TQTA_BOOKS.map((book, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: bookNode(book, copy(book)),
    })),
  };
}

/** «Kitablar» section of /llms.txt (AZ): one line per book with audience, size, price and where to read it. */
export function booksLlmsSection(
  copy: (book: TqtaBook) => BookCopy,
  unitLabel: (book: TqtaBook) => string
): string {
  const lines = TQTA_BOOKS.map((book) => {
    const price = book.price === null ? `qiymət: ${tqtaBookUrl(book)}` : `${tqtaPrice(book.price)} AZN`;
    const { sub, audience } = copy(book);
    return `- [${book.title}](${SITE_URL}${BOOKS_PATH}#${book.slug}): ${sub}. Kimin üçün: ${audience} ${unitLabel(book)}, ${price}. Oxu: ${tqtaBookUrl(book)}`;
  });
  return [
    '## Kitablar (TQTA)',
    '',
    `Müəllif: ${TQTA_BOOK_AUTHOR}. Nəşriyyat və satıcı: ${TQTA_BOOK_PUBLISHER} (${TQTA_SITE_URL}). Dil: Azərbaycan. Kitablar kağız deyil, tqta.az-da onlayn oxunur (çoxunda özünüyoxlama sualları); hər kitabın pulsuz nümunə dərsi var, sonrakı nəşrlər pulsuzdur. Sifariş WhatsApp ilə, ödəniş nağd və ya bank köçürməsi. Siyahı: ${SITE_URL}${BOOKS_PATH}`,
    '',
    ...lines,
  ].join('\n');
}
