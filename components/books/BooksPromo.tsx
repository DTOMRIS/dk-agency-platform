'use client';

/** TASK-0575: small «TQTA books» card for the blog article sidebar → /kitablar. */
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { recommendedBook, TQTA_BOOKS, type TqtaBookKey } from '@/lib/books/tqta-books';
import { normalizeLocale, withLocale } from '@/i18n/config';

export default function BooksPromo({ context = '', bookKey }: { context?: string; bookKey?: TqtaBookKey }) {
  const book = bookKey ? TQTA_BOOKS.find(item => item.key === bookKey) : recommendedBook(context);
  const t = useTranslations('booksPage');
  const locale = normalizeLocale(useLocale());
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
