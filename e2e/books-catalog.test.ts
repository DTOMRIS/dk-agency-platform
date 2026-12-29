import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { TQTA_BOOKS, TQTA_COURSE_BOOKS, recommendedBook, tqtaBookSampleUrl, tqtaBookUnit, tqtaBookUrl, tqtaPrice } from '../lib/books/tqta-books';

test('catalog has 19 unique books with local covers and real sample routes', () => {
  assert.equal(TQTA_BOOKS.length, 19); assert.equal(new Set(TQTA_BOOKS.map(book => book.slug)).size, 19);
  for (const book of TQTA_BOOKS) {
    assert.ok(existsSync(new URL(`../public${book.cover}`, import.meta.url)));
    assert.equal(new URL(tqtaBookUrl(book)).hostname, 'tqta.az');
    assert.match(tqtaBookSampleUrl(book), /^https:\/\/tqta.az\/kitab\/(fr-101|rk-101|mk-101|nl-01|rm-01|ba-001|gs-001|pz-101|c[a-z]{2}-01)$/);
  }
});
test('pocket books: eleven, one price, own unit and unique cover numbers; course books are not sold', () => {
  const pocket = TQTA_BOOKS.filter(book => book.pocketNo);
  assert.equal(pocket.length, 11); assert.equal(new Set(pocket.map(book => book.pocketNo)).size, 11);
  for (const book of pocket) { assert.equal(book.price, 3.99); assert.equal(tqtaBookUnit(book), 'sections'); }
  for (const book of TQTA_COURSE_BOOKS) {
    assert.ok(existsSync(new URL(`../public${book.cover}`, import.meta.url)));
    assert.ok(!TQTA_BOOKS.some(item => item.title === book.title));
  }
  assert.equal(tqtaPrice(99), '99'); assert.equal(tqtaPrice(49.9), '49,90'); assert.equal(tqtaPrice(3.99, 'en'), '3.99');
});
test('ambiguous January promotion does not become a permanent price or invented expiry', () => {
  for (const key of ['novbeLiderliyi', 'restoranIdareetmesi']) {
    const book = TQTA_BOOKS.find(item => item.key === key)!;
    assert.equal(book.price, null); assert.equal(book.referencePrice, 59);
  }
  assert.equal(TQTA_BOOKS.find(book => book.key === 'ozRestoranin')?.price, 99);
  for (const key of ['ofisiant', 'barista']) assert.equal(TQTA_BOOKS.find(book => book.key === key)?.price, 59);
});
test('recommendations follow actual topic and leave unrelated content generic', () => {
  assert.equal(recommendedBook('franchise devir')?.key, 'markaniCoxalt');
  assert.equal(recommendedBook('qəhvə barista')?.key, 'barista');
  assert.equal(recommendedBook('növbə komanda')?.key, 'novbeLiderliyi');
  assert.equal(recommendedBook('food-cost')?.key, 'restoranIdareetmesi');
  assert.equal(recommendedBook('restoran marketinq')?.key, 'masaniDoldur');
  assert.equal(recommendedBook('pizza')?.key, 'pizza');
  assert.equal(recommendedBook('unknown'), undefined);
});
