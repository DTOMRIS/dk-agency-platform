'use client';

/** TASK-0575: small «TQTA books» card for the blog article sidebar → /kitablar. */
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { BookOpen } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';

export default function BooksPromo() {
  const t = useTranslations('booksPage');
  const locale = normalizeLocale(useLocale());
  return (
    <Link
      href={withLocale(locale, '/kitablar')}
      data-testid="books-promo"
      className="flex items-start gap-3 rounded-2xl border border-[#E4DCCD] bg-white p-4 transition hover:border-[#BE2F47]"
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FDECEF] text-[#BE2F47]">
        <BookOpen size={18} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <b className="block text-[14.5px] font-black text-[#0F172A]">{t('promoTitle')}</b>
        <span className="mt-0.5 block text-[13px] leading-5 text-slate-700">{t('promoBody')}</span>
        <span className="mt-1 block text-[13px] font-bold text-[#BE2F47]">{t('promoCta')} →</span>
      </span>
    </Link>
  );
}
