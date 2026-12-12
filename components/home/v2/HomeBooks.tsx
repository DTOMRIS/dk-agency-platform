'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { TQTA_BOOKS, tqtaBookSampleUrl, type TqtaBookKey } from '@/lib/books/tqta-books';
import { inter } from './font';
import styles from './homeV2.module.css';

const PICKS: readonly TqtaBookKey[] = ['ozRestoranin', 'restoranIdareetmesi', 'ofisiant'];

/** Homepage discovery uses the same catalog as /kitablar; no duplicated price or promotion. */
export default function HomeBooks() {
  const t = useTranslations('homeBooks');
  const locale = normalizeLocale(useLocale());
  return <section aria-labelledby="home-books-title" data-testid="home-books" className={`${styles.v2} ${inter.className} border-y border-[#E4DCCD] bg-[#F6F1E9] py-9 text-slate-900 sm:py-12`}>
    <div className={styles.wrap}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-700">{t('eyebrow')}</p>
          <h2 id="home-books-title" className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">{t('title')}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-700">{t('body')}</p>
        </div>
        <Link href={withLocale(locale, '/kitablar')} data-testid="home-books-all" className="inline-flex min-h-11 items-center rounded-full border border-slate-400 bg-white px-5 py-3 text-sm font-bold text-slate-900">{t('all')} →</Link>
      </div>
      <ul className="mt-6 grid gap-3 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {PICKS.map((key, index) => {
          const book = TQTA_BOOKS.find(item => item.key === key);
          if (!book) return null;
          return <li key={book.key} className={`flex min-w-0 gap-4 rounded-[22px] border border-[#E4DCCD] bg-white text-slate-900 ${index === 0 ? 'p-5 md:row-span-2 md:items-center md:p-7' : 'p-3'}`}>
            <Link href={`${withLocale(locale, '/kitablar')}#${book.slug}`} className="shrink-0" aria-label={book.title}>
              <Image src={book.cover} alt={book.title} width={90} height={124} className={`${index === 0 ? 'h-36 w-[100px] md:h-48 md:w-[132px]' : 'h-20 w-[58px]'} rounded-md object-contain`} />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col items-start">
              <p className="text-xs font-semibold text-slate-700">{t(`roles.${book.key}`)}</p>
              {index === 0 && <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 md:text-xl">{t('featuredQuestion')}</h3>}
              <Link href={`${withLocale(locale, '/kitablar')}#${book.slug}`} className="mt-2 text-base font-bold leading-snug text-slate-900">{book.title}</Link>
              <a href={tqtaBookSampleUrl(book)} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center pt-3 text-xs font-bold text-slate-900 underline">{t('sample')} ↗</a>
            </div>
          </li>;
        })}
      </ul>
      <p className="mt-4 text-xs leading-5 text-slate-700">{t('note')}</p>
    </div>
  </section>;
}
