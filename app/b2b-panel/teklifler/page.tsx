'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight, Briefcase, Mail, MessageCircle, Phone, RefreshCw, Search } from 'lucide-react';
import { formatDateTime, useOwnerListings } from '@/components/b2b-panel/useOwnerListings';

/** An inquiry inbox backed by listing_leads; replies use the buyer's selected contact channel. */
export default function OffersPage() {
  const t = useTranslations('b2bPages.offers');
  const ti = useTranslations('listingInbox');
  const locale = useLocale();
  const prefix = locale === 'az' ? '' : `/${locale}`;
  const { listings, loading, failed, refreshing, refresh } = useOwnerListings();
  const [query, setQuery] = useState('');
  const searchParams = useSearchParams();
  const requestedListing = searchParams.get('listing');
  const initialListing = requestedListing && /^\d+$/.test(requestedListing) ? requestedListing : 'all';
  const [selection, setSelection] = useState<{ source: string; value: string } | null>(null);
  const listingId = selection?.source === initialListing ? selection.value : initialListing;
  const setListingId = (value: string) => setSelection({ source: initialListing, value });
  const offers = useMemo(() => listings
    .flatMap(listing => (listing.leads ?? []).map(lead => ({ lead, listing })))
    .sort((a, b) => b.lead.createdAt.localeCompare(a.lead.createdAt)), [listings]);
  const filtered = offers.filter(({ lead, listing }) => {
    if (listingId !== 'all' && String(listing.id) !== listingId) return false;
    const text = `${lead.name} ${lead.message} ${listing.title}`.toLocaleLowerCase(locale);
    return text.includes(query.trim().toLocaleLowerCase(locale));
  });
  const fieldClass = 'min-h-11 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900';
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 text-slate-900 sm:px-6 sm:py-8" data-testid="listing-inbox">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-slate-900">{ti('title')}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-700">{ti('subtitle')}</p>
        </div>
        <button type="button" disabled={refreshing} onClick={() => void refresh()} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-900 disabled:opacity-60">
          <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />{ti(refreshing ? 'refreshing' : 'refresh')}
        </button>
      </div>
      {failed && <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-slate-900">
        <p>{ti('error')}</p>
        <button type="button" disabled={refreshing} onClick={() => void refresh()} className="mt-2 min-h-11 font-semibold text-slate-900 underline disabled:opacity-60">{ti('retry')}</button>
      </div>}
      <div className="mt-6 grid min-w-0 gap-3 sm:grid-cols-[1fr_240px]">
        <label className="min-w-0 text-sm font-semibold text-slate-900">{ti('search')}
          <span className="relative mt-2 block"><Search size={16} className="pointer-events-none absolute left-3 top-3.5 text-slate-600" /><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={ti('searchHint')} className={`${fieldClass} pl-9`} /></span>
        </label>
        <label className="min-w-0 text-sm font-semibold text-slate-900">{ti('listingFilter')}
          <select value={listingId} onChange={event => setListingId(event.target.value)} className={`${fieldClass} mt-2`}>
            <option value="all">{ti('allListings')}</option>
            {listings.map(listing => <option key={listing.id} value={listing.id}>{listing.title}</option>)}
          </select>
        </label>
      </div>
      <p role="status" className="mt-4 text-sm text-slate-700">{loading ? t('loading') : ti('count', { count: filtered.length })}</p>
      {!loading && offers.length === 0 && !failed ? <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <Briefcase size={28} className="mx-auto text-slate-600" />
        <p className="mt-4 font-semibold text-slate-900">{t('emptyTitle')}</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-700">{listings.length === 0 ? t('emptyNoListings') : t('emptyHasListings')}</p>
        <Link href={`${prefix}${listings.length === 0 ? '/b2b-panel/yeni-ilan' : '/b2b-panel/ilanlarim'}`} className="mt-5 inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 text-sm font-semibold text-slate-900">{listings.length === 0 ? t('ctaNewListing') : t('ctaMyListings')}</Link>
      </div> : null}
      {!loading && offers.length > 0 && filtered.length === 0 && <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-800">{ti('noMatches')}</p>}
      <ul className="mt-5 space-y-3" data-testid="offers-list">
        {filtered.map(({ lead, listing }, index) => {
          const digits = lead.phone.replace(/\D/g, '');
          const safePhone = digits.length >= 7 && digits.length <= 15 ? `${lead.phone.trim().startsWith('+') ? '+' : ''}${digits}` : '';
          const safeEmail = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(lead.email) ? lead.email : '';
          return <li key={`${listing.id}-${lead.createdAt}-${index}`} className="min-w-0 rounded-2xl border border-[#E4DCCD] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h2 className="min-w-0 break-words font-bold text-slate-900">{lead.name}</h2>
              <time dateTime={lead.createdAt} className="text-xs tabular-nums text-slate-700">{formatDateTime(lead.createdAt)}</time>
            </div>
            <Link href={`${prefix}/b2b-panel/ilanlarim/${listing.id}`} className="mt-2 inline-flex max-w-full items-start gap-1 text-sm font-semibold text-slate-800 underline"><span className="min-w-0 break-words">{listing.title}</span><ArrowUpRight size={15} className="mt-0.5 shrink-0" /></Link>
            {lead.message && <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-slate-800">{lead.message}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              {safePhone && <a href={`tel:${safePhone}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-900"><Phone size={15} />{ti('call')}</a>}
              {safePhone && <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-900"><MessageCircle size={15} />WhatsApp</a>}
              {safeEmail && <a href={`mailto:${encodeURIComponent(safeEmail)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-900"><Mail size={15} />{ti('email')}</a>}
              {!safePhone && !safeEmail && <p className="text-sm text-slate-700">{ti('noContact')}</p>}
            </div>
          </li>;
        })}
      </ul>
    </div>
  );
}
