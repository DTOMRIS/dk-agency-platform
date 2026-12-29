'use client';

/**
 * TASK-0575: /kitablar — TQTA professional books on DK. Order = WhatsApp (counted through /api/leads/whatsapp),
 * payment cash or card-to-card (owner 2026-12-06); «sample lesson» opens the book page on tqta.az.
 */

import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { normalizeLocale, withLocale } from '@/i18n/config';
import home from '@/components/home/v2/homeV2.module.css';
import { inter } from '@/components/home/v2/font';
import { Crumbs } from '@/components/inner/InnerParts';
import s from '@/components/inner/inner.module.css';
import { whatsappHref, WHATSAPP_LINK_REL } from '@/lib/contact-channels';
import { BOOKS_FAQ_KEYS, TQTA_BOOKS, TQTA_COURSE_BOOKS, tqtaBookUnit, tqtaBookUrl, tqtaBookSampleUrl, tqtaPrice } from '@/lib/books/tqta-books';

const MAIN_BOOKS = TQTA_BOOKS.filter((book) => !book.pocketNo);
const POCKET_BOOKS = TQTA_BOOKS.filter((book) => book.pocketNo);

export default function BooksPage() {
  const t = useTranslations('booksPage');
  const locale = normalizeLocale(useLocale());

  return (
    <div className={`${s.page} ${inter.className}`}>
      <div className={home.wrap}>
        <Crumbs backHref={withLocale(locale, '/')} backLabel={t('back')} />

        <div className={s.tpHead}>
          <div style={{ minWidth: 0 }}>
            <div className={s.tpHeadMeta}>
              <span className={home.eyebrow}>
                <span className={home.dot} />
                {t('eyebrow')}
              </span>
            </div>
            <h1>{t('title')}</h1>
            <p className={s.lead}>{t('lead')}</p>
          </div>
        </div>

        <ul className="grid gap-5 md:grid-cols-2" data-testid="books-list">
          {MAIN_BOOKS.map((book) => (
            <li id={book.slug} key={book.key} className="flex flex-col rounded-[22px] border border-[#E4DCCD] bg-white p-6">
              <div className="flex items-start gap-4">
                <Image src={book.cover} alt={book.title} width={140} height={190} className="h-40 w-28 shrink-0 rounded-lg object-contain sm:h-48 sm:w-36" />
                <div className="min-w-0">
                  <p className="text-[11.5px] font-black uppercase tracking-[0.14em] text-[#BE2F47]">
                    {book.forOwners ? t('seriesManagement') : t('seriesStaff')}
                  </p>
                  <h2 className="mt-1 text-[21px] font-black leading-tight text-[#0F172A]">{book.title}</h2>
                  <p className="mt-1 text-[14.5px] leading-6 text-slate-700">{t(`items.${book.key}.sub`)}</p>
                </div>
              </div>
              <p className="mt-4 text-[14px] leading-6 text-slate-700">
                <b className="text-slate-900">{t('forLabel')}</b> {t(`items.${book.key}.for`)}
              </p>
              <p className="mt-4 flex items-baseline gap-3 text-slate-900">
                {book.price !== null ? <span className="text-[26px] font-black">{tqtaPrice(book.price, locale)} AZN</span> : <a href={`${tqtaBookUrl(book)}#sifaris`} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-slate-900 underline">{t('currentPrice')}</a>}
                <span className="text-[14px] text-slate-700">{t(tqtaBookUnit(book), { count: book.lessons })}</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(t('orderMessage', { title: book.title }))}
                  rel={WHATSAPP_LINK_REL}
                  data-testid={`book-order-${book.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-[#BE2F47] bg-[#FFF1F3] px-5 py-3 text-sm font-bold text-slate-900"
                >
                  {t('orderCta')}
                </a>
                <a href={tqtaBookSampleUrl(book)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900">
                  {t('sampleCta')}
                </a>
              </div>
            </li>
          ))}
        </ul>

        <section className="mt-10" aria-labelledby="books-pocket-title" data-testid="pocket-books">
          <h2 id="books-pocket-title" className={s.h2}>{t('pocketTitle')}</h2>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-6 text-slate-700">{t('pocketBody', { price: tqtaPrice(POCKET_BOOKS[0].price ?? 0, locale) })}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {POCKET_BOOKS.map((book) => (
              <li id={book.slug} key={book.key} className="flex min-w-0 flex-col rounded-[18px] border border-[#E4DCCD] bg-white p-3 sm:p-4">
                <Image src={book.cover} alt={`${book.title}, ${t('pocketNo', { no: book.pocketNo ?? 0 })}`} width={300} height={400} sizes="(max-width: 640px) 45vw, 260px" className="aspect-[3/4] h-auto w-full rounded-lg object-cover" />
                <h3 className="mt-3 text-[17px] font-black leading-tight text-[#0F172A]">{book.title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-slate-700">{t(`items.${book.key}.sub`)}</p>
                <p className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-3 text-slate-900">
                  <span className="whitespace-nowrap text-[17px] font-black">{tqtaPrice(book.price ?? 0, locale)} AZN</span>
                  <span className="whitespace-nowrap text-[12.5px] text-slate-700">{t(tqtaBookUnit(book), { count: book.lessons })}</span>
                </p>
                <div className="mt-3 flex flex-col gap-2">
                  <a href={whatsappHref(t('orderMessage', { title: book.title }))} rel={WHATSAPP_LINK_REL} data-testid={`book-order-${book.slug}`} className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#BE2F47] bg-[#FFF1F3] px-3 text-sm font-bold text-slate-900">{t('pocketOrder')}</a>
                  <a href={tqtaBookSampleUrl(book)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 bg-white px-3 text-sm font-bold text-slate-900">{t('pocketSample')}</a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-[22px] border border-[#E4DCCD] bg-white p-6 text-slate-900">
          <h2 className={s.h2}>{t('courseTitle')}</h2>
          <div className="mt-4 flex gap-4">
            {TQTA_COURSE_BOOKS.map((book) => (
              <Image key={book.title} src={book.cover} alt={book.title} width={120} height={160} className="h-40 w-[120px] rounded-lg object-cover" />
            ))}
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-700">{t('courseBody')}</p>
          <a href="https://tqta.az/kurslar" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center font-bold text-slate-900 underline">{t('courseCta')}</a>
          <h3 className="mt-6 font-bold text-slate-900">{t('teamTitle')}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{t('teamBody')}</p>
          <a href="https://tqta.az/kitablar" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center font-bold text-slate-900 underline">{t('teamCta')}</a>
        </section>
        <section className="mt-10 rounded-[22px] border border-[#E4DCCD] bg-[#FBF8F3] p-6 sm:p-7" aria-labelledby="books-how-title">
          <h2 id="books-how-title" className={s.h2}>{t('howTitle')}</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {(['step1', 'step2', 'step3'] as const).map((step, i) => (
              <li key={step} className="rounded-2xl bg-white p-5">
                <span className="text-[13px] font-black text-[#BE2F47]">{i + 1}</span>
                <b className="mt-1 block text-[15.5px] text-[#0F172A]">{t(`${step}Title`)}</b>
                <span className="mt-1 block text-[14px] leading-6 text-slate-700">{t(`${step}Body`)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[14px] leading-6 text-slate-700">{t('note')}</p>
        </section>
        <section className="mt-10 rounded-[22px] border border-[#E4DCCD] bg-white p-6 sm:p-7" aria-labelledby="books-faq-title" data-testid="books-faq">
          <h2 id="books-faq-title" className={s.h2}>{t('faqTitle')}</h2>
          <dl className="mt-4 divide-y divide-[#EFE8DC]">
            {BOOKS_FAQ_KEYS.map((n) => (
              <div key={n} className="py-4">
                <dt className="text-[15.5px] font-bold text-slate-900">{t(`faq.q${n}`)}</dt>
                <dd className="mt-1 text-[14px] leading-6 text-slate-700">{t(`faq.a${n}`)}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
