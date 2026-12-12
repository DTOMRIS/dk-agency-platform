'use client';

/** TASK-0575: small «TQTA books» card for the blog article sidebar → /kitablar. */
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { recommendedBook, TQTA_BOOKS, type TqtaBookKey } from '@/lib/books/tqta-books';
import { normalizeLocale, withLocale } from '@/i18n/config';

export default function BooksPromo({ context = '', bookKey, featured = false }: { context?: string; bookKey?: TqtaBookKey; featured?: boolean }) {
  const book = bookKey ? TQTA_BOOKS.find(item => item.key === bookKey) : recommendedBook(context);
  const t = useTranslations('booksPage');
  const locale = normalizeLocale(useLocale());
  if (featured && book) return (
    <section data-testid="franchise-book-feature" className="grid items-center gap-8 rounded-[28px] border border-[#E4DCCD] bg-[#F6F1E9] p-6 text-slate-900 sm:grid-cols-[180px_1fr] sm:p-10">
      <div className="mx-auto w-36 rounded-xl bg-[#E7DCD0] px-3 py-4 shadow-[0_18px_38px_-22px_#0F172A66] sm:w-44">
        <Image src={book.cover} alt={book.title} width={180} height={240} className="h-auto w-full object-contain" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[#BE2F47]">{t(`items.${book.key}.sub`)}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{book.title}</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">{t(`items.${book.key}.for`)}</p>
        <Link href={`${withLocale(locale, '/kitablar')}#${book.slug}`} data-testid="books-promo" className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-xl border border-[#BE2F47] bg-white px-5 py-3 text-sm font-bold text-slate-900">
          {t('promoCta')}<ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
  return (
    <Link
      href={`${withLocale(locale, '/kitablar')}${book ? `#${book.slug}` : ''}`}
      data-testid="books-promo"
      className="flex items-start gap-3 rounded-2xl border border-[#E4DCCD] bg-white p-4 transition hover:border-[#BE2F47]"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDECEF] text-[#BE2F47]">
        {book ? <Image src={book.cover} alt="" width={40} height={54} className="h-14 w-10 object-contain" /> : <BookOpen size={18} aria-hidden="true" />}
      </span>
      <span className="min-w-0">
        <b className="block text-[14.5px] font-black text-[#0F172A]">{book?.title ?? t('promoTitle')}</b>
        <span className="mt-0.5 block text-[13px] leading-5 text-slate-700">{book ? t(`items.${book.key}.for`) : t('promoBody')}</span>
        <span className="mt-1 block text-[13px] font-bold text-[#BE2F47]">{t('promoCta')} →</span>
      </span>
    </Link>
  );
}
