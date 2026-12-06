'use client';

/**
 * TASK-0575: /kitablar — TQTA professional books on DK. Order = WhatsApp (counted through /api/leads/whatsapp),
 * payment cash or card-to-card (owner 2026-12-06); «sample lesson» opens the book page on tqta.az.
 */

import { useLocale, useTranslations } from 'next-intl';
import { BookOpen } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import home from '@/components/home/v2/homeV2.module.css';
import { inter } from '@/components/home/v2/font';
import { Crumbs } from '@/components/inner/InnerParts';
import s from '@/components/inner/inner.module.css';
import { whatsappHref } from '@/lib/contact-channels';
import { TQTA_BOOKS, TQTA_BOOK_PRICE_AZN, tqtaBookUrl } from '@/lib/books/tqta-books';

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
          {TQTA_BOOKS.map((book) => (
            <li key={book.key} className="flex flex-col rounded-[22px] border border-[#E4DCCD] bg-white p-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FDECEF] text-[#BE2F47]">
                  <BookOpen size={22} aria-hidden="true" />
                </span>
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
                <span className="text-[26px] font-black">{TQTA_BOOK_PRICE_AZN} AZN</span>
                <span className="text-[14px] text-slate-700">{t('lessons', { count: book.lessons })}</span>
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappHref(t('orderMessage', { title: book.title }))}
                  data-testid={`book-order-${book.slug}`}
                  className={`${home.btn} ${home.btnRed}`}
                >
                  {t('orderCta')}
                </a>
                <a href={tqtaBookUrl(book)} target="_blank" rel="noopener noreferrer" className={`${home.btn} ${home.btnGhost}`}>
                  {t('sampleCta')}
                </a>
              </div>
            </li>
          ))}
        </ul>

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
      </div>
    </div>
  );
}
