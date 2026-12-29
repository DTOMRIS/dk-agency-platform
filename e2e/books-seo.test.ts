/**
 * TASK-0594: /kitablar structured data and the llms.txt books block match the catalog (lib/books/tqta-books.ts):
 * author / publisher as printed on tqta.az, an Offer only where the price is fixed, FAQ copy in all four locales.
 * Run with: npx tsx e2e/books-seo.test.ts   (no network, no database)
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { booksItemListNode, booksLlmsSection } from '../lib/books/books-seo';
import { BOOKS_FAQ_KEYS, TQTA_BOOKS, tqtaBookUnit, tqtaPrice } from '../lib/books/tqta-books';

type Node = Record<string, unknown>;
const copy = () => ({ sub: 'Alt başlıq', audience: 'ofisiantlar.' });

function main() {
  // 1. ItemList of Book: author, publisher, format, offers only with a fixed price.
  const list = booksItemListNode('en', 'Professional books', copy);
  assert.equal(list['@type'], 'ItemList');
  assert.equal(list.url, 'https://dkagency.com.tr/en/kitablar');
  const items = list.itemListElement as Array<{ position: number; item: Node }>;
  assert.equal(items.length, TQTA_BOOKS.length);
  items.forEach(({ position, item }, i) => {
    const book = TQTA_BOOKS[i];
    assert.equal(position, i + 1);
    assert.equal(item['@type'], 'Book');
    assert.equal(item.name, book.title);
    assert.equal(item.inLanguage, 'az');
    assert.equal(item.bookFormat, 'https://schema.org/EBook');
    assert.equal((item.author as Node).name, 'Doğan Tomris');
    assert.equal((item.publisher as Node).name, 'TQTA');
    assert.equal(item.url, `https://tqta.az/kitablar/${book.slug}`);
    assert.equal(item.image, `https://dkagency.com.tr${book.cover}`);
    const offer = item.offers as Node | undefined;
    if (book.price === null) {
      assert.equal(offer, undefined, `${book.title}: promotion price must not be published`);
    } else {
      assert.equal(offer?.price, book.price.toFixed(2));
      assert.equal(offer?.priceCurrency, 'AZN');
    }
  });
  assert.equal(
    booksItemListNode('az', 'x', copy).url,
    'https://dkagency.com.tr/kitablar',
    'az has no prefix'
  );

  // 2. Catalog facts re-checked on tqta.az 2026-12-19 (Bölmə 0 added 6 chapters: 56).
  const oz = TQTA_BOOKS.find((b) => b.key === 'ozRestoranin');
  assert.equal(oz?.lessons, 56);
  assert.equal(tqtaBookUnit(oz!), 'chapters');

  // 3. llms.txt block: one line per book, page anchor, author/publisher line.
  const section = booksLlmsSection(copy, (b) => `${b.lessons} ${tqtaBookUnit(b)}`);
  assert.match(section, /^## Kitablar \(TQTA\)/);
  assert.match(section, /Müəllif: Doğan Tomris\. Nəşriyyat və satıcı: TQTA/);
  for (const book of TQTA_BOOKS) {
    assert.ok(section.includes(`(https://dkagency.com.tr/kitablar#${book.slug})`), book.slug);
    if (book.price !== null)
      assert.ok(section.includes(`${tqtaPrice(book.price)} AZN`), `${book.title} price`);
  }

  // 4. FAQ copy (visible section + FAQPage) exists in every locale.
  for (const locale of ['az', 'ru', 'en', 'tr']) {
    const messages = JSON.parse(
      readFileSync(path.join(__dirname, `../messages/${locale}.json`), 'utf8')
    );
    const page = messages.booksPage;
    for (const key of ['sections', 'pocketTitle', 'pocketBody', 'pocketNo', 'pocketOrder', 'pocketSample']) assert.ok(page[key], `${locale} ${key}`);
    for (const book of TQTA_BOOKS) assert.ok(page.items?.[book.key]?.sub && page.items[book.key].for, `${locale} ${book.key} copy`);
    assert.ok(page.faqTitle, `${locale} faqTitle`);
    for (const book of TQTA_BOOKS) {
      // A count written into the subtitle must match the catalog (it once said 49 while tqta.az said 50).
      for (const m of String(page.items?.[book.key]?.sub ?? '').matchAll(/\b(\d{2,3})\b/g)) {
        assert.equal(Number(m[1]), book.lessons, `${locale} ${book.key} subtitle count`);
      }
    }
    for (const n of BOOKS_FAQ_KEYS) {
      assert.ok(page.faq?.[`q${n}`] && page.faq?.[`a${n}`], `${locale} faq ${n}`);
    }
  }

  console.log(
    `books-seo: OK (${TQTA_BOOKS.length} books, ${TQTA_BOOKS.filter((b) => b.price !== null).length} offers, FAQ x4 locales)`
  );
}

main();
