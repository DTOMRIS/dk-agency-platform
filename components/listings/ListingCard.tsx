'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import type { MockListing } from '@/lib/data/mockListings';
import { getSectorLabel } from '@/lib/data/listingSectors';
import { AZ_NUMBER_LOCALE } from '@/lib/i18n/format';
import type { ListingTone } from '@/components/listings/listing-tones';

interface ListingCardProps { listing: MockListing; onOpen: (listing: MockListing) => void; tone?: ListingTone; }
function readFavorites(): number[] {
  try { const value: unknown = JSON.parse(localStorage.getItem('dk_favorites') || '[]'); return Array.isArray(value) ? value.filter((id): id is number => typeof id === 'number') : []; }
  catch { return []; }
}
export default function ListingCard({ listing, onOpen, tone = 'panel' }: ListingCardProps) {
  const t = useTranslations('marketplace');
  const tc = useTranslations('listingsV2.card');
  const tCategory = useTranslations('createListing');
  const locale = useLocale() as 'az' | 'en' | 'ru' | 'tr';
  const [isFavorite, setIsFavorite] = useState(false);
  useEffect(() => {
    const sync = () => setIsFavorite(readFavorites().includes(listing.id));
    const timer = window.setTimeout(sync, 0);
    window.addEventListener('dk_favorites_changed', sync);
    window.addEventListener('storage', sync);
    return () => { window.clearTimeout(timer); window.removeEventListener('dk_favorites_changed', sync); window.removeEventListener('storage', sync); };
  }, [listing.id]);
  const toggleFavorite = () => {
    const favorites = readFavorites();
    const next = favorites.includes(listing.id) ? favorites.filter(id => id !== listing.id) : [...favorites, listing.id];
    try { localStorage.setItem('dk_favorites', JSON.stringify(next)); setIsFavorite(next.includes(listing.id)); window.dispatchEvent(new Event('dk_favorites_changed')); } catch { /* Storage may be disabled; do not claim it was saved. */ }
  };
  const facts = (['monthlyRevenue', 'monthlyNetProfit', 'rentAmount', 'area'] as const).flatMap(key => {
    const raw = listing.typeSpecificData[key];
    if ((typeof raw !== 'number' && typeof raw !== 'string') || (typeof raw === 'string' && raw.trim() === '') || !Number.isFinite(Number(raw))) return [];
    const value = Number(raw);
    if (value < 0 && key !== 'monthlyNetProfit') return [];
    return [{ key, value: `${new Intl.NumberFormat(AZ_NUMBER_LOCALE).format(value)} ${key === 'area' ? 'm²' : 'AZN'}` }];
  }).slice(0, 3);
  const price = listing.priceLabel || (listing.price > 0 ? `${new Intl.NumberFormat(AZ_NUMBER_LOCALE).format(listing.price)} ${listing.currency}` : t('priceOnRequest'));
  return <article data-testid="marketplace-listing" className={`group overflow-hidden rounded-[20px] border border-[#E4DCCD] bg-white text-slate-900 transition hover:border-slate-400 hover:shadow-[0_12px_35px_-28px_rgba(15,23,42,0.4)] ${tone === 'v2' ? 'md:grid md:grid-cols-[180px_minmax(0,1fr)] xl:grid-cols-[190px_minmax(0,1fr)_180px]' : ''}`}>
    <div className="relative min-w-0">
      <button type="button" aria-label={t('viewImage')} onClick={() => onOpen(listing)} className="relative block aspect-[16/9] w-full overflow-hidden bg-[#EFE9DE] text-slate-900 md:h-full md:min-h-[210px]">
        <Image src={listing.images[0]?.url ?? '/images/listings/placeholder-1.svg'} alt={listing.images[0]?.alt ?? listing.title} fill className="object-cover transition duration-500 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, 190px" />
      </button>
      <button type="button" onClick={toggleFavorite} aria-label={isFavorite ? tc('favRemove') : tc('favAdd')} aria-pressed={isFavorite} className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/95 text-slate-900 shadow-sm">
        <Star size={18} className={isFavorite ? 'fill-amber-300 text-slate-900' : ''} aria-hidden="true" />
      </button>
    </div>
    <div className="min-w-0 p-5">
      <div className="flex flex-wrap gap-2 text-[11px] font-bold">
        <span className="rounded-md bg-[#F5F1E9] px-2 py-1 text-slate-800">{tCategory(`categories.${listing.type}.label`)}</span>
        {listing.status === 'showcase_ready' && <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">{t('published')}</span>}
      </div>
      <h3 className="mt-3 text-lg font-extrabold leading-snug tracking-tight text-slate-900"><button type="button" onClick={() => onOpen(listing)} className="min-h-11 text-left text-slate-900 hover:underline">{listing.title}</button></h3>
      <p className="mt-2 flex flex-wrap items-center gap-1 text-xs text-slate-600"><MapPin size={13} aria-hidden="true" />{listing.city}{listing.district ? `, ${listing.district}` : ''}{listing.sector ? ` · ${getSectorLabel(listing.sector, locale)}` : ''}</p>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-700">{listing.description}</p>
      {facts.length > 0 && <><dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#EFE9DE] pt-3 sm:grid-cols-3">{facts.map(fact => <div key={fact.key} className="min-w-0"><dt className="text-[11px] text-slate-600">{t(`facts.${fact.key}`)}</dt><dd className="mt-1 break-words text-sm font-bold text-slate-900">{fact.value}</dd></div>)}</dl><p className="mt-2 text-[10px] leading-relaxed text-slate-600">{t('declared')}</p></>}
    </div>
    <div className={`flex min-w-0 flex-wrap items-center justify-between gap-4 border-t border-[#EFE9DE] bg-[#FCFBF8] px-5 py-4 ${tone === 'v2' ? 'md:col-span-2 xl:col-span-1 xl:flex-col xl:items-start xl:justify-center xl:border-l xl:border-t-0' : ''}`}>
      <div><p className="text-[11px] font-medium text-slate-600">{t('askingPrice')}</p><p className="mt-1 break-words text-xl font-black tracking-tight text-slate-900">{price}</p></div>
      <button type="button" onClick={() => onOpen(listing)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#D5CABB] bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:border-slate-900">{t('viewListing')}<ArrowUpRight size={16} aria-hidden="true" /></button>
    </div>
  </article>;
}
