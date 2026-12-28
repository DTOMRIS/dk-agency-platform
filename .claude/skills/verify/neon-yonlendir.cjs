/**
 * Neon sürücüsünün sorğularını lokal bazaya yönəldir (`lokal-baza.mjs`). `NODE_OPTIONS=--require` ilə yüklənir, tətbiq kodu dəyişmir.
 * Təhlükəsizlik: DATABASE_URL `lokal.test` deyilsə proses DAYANIR — bu fayl yüklü ikən canlı bazaya sorğu getməsin.
 */
const url = process.env.DATABASE_URL ?? '';
if (!/@db\.lokal\.test\//.test(url)) {
  console.error('⛔ verify: DATABASE_URL lokal deyil (db.lokal.test gözlənilir) — dayandırıldı');
  process.exit(3);
}
const hedef = `http://127.0.0.1:${process.env.VERIFY_BAZA_PORT ?? 5456}/sql`;
const esas = globalThis.fetch;
globalThis.fetch = function (giris, init) {
  const u = typeof giris === 'string' ? giris : (giris?.url ?? String(giris));
  return /^https:\/\/[^/]*lokal\.test\/sql/.test(u) ? esas(hedef, init) : esas(giris, init);
};
