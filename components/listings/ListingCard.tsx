'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ImageOff, MapPin, Star } from 'lucide-react';
import { useTranslations, useLocale } from 'next-intl';
import type { MockListing } from '@/lib/data/mockListings';
import { getSectorLabel } from '@/lib/data/listingSectors';
import { formatNumber } from '@/lib/i18n/format';
import { canOptimizeImage } from '@/lib/images/optimizedHosts';
import { isListingPhoto } from '@/lib/listings/listing-photos';
import type { ListingTone } from '@/components/listings/listing-tones';

interface ListingCardProps { listing: MockListing; onOpen: (listing: MockListing) => void; tone?: ListingTone; }
function readFavorites(): number[] {
  try { const value: unknown = JSON.parse(localStorage.getItem('dk_favorites') || '[]'); return Array.isArray(value) ? value.filter((id): id is number => typeof id === 'number') : []; }
  catch { return []; }
}
const monthlyFields = ['monthlyRevenue', 'monthlyNetProfit', 'rentAmount'] as const;

function readAmount(raw: unknown, allowNegative = false): number | null {
  if (typeof raw !== 'number' && (typeof raw !== 'string' || !/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw.trim()))) return null;
  const value = Number(raw);
  return Number.isFinite(value) && (allowNegative || value >= 0) ? value : null;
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

  const row = tone === 'v2';
  const photo = listing.images?.find(isListingPhoto);
  const facts = monthlyFields.map(key => ({
    key,
    value: readAmount(listing.typeSpecificData?.[key], key === 'monthlyNetProfit'),
  })).filter(fact => listing.type === 'devir' || fact.value !== null);
  const area = readAmount(listing.typeSpecificData?.area);
  const askingPrice = readAmount(listing.price);
  const price = listing.priceLabel?.trim() || (askingPrice && listing.currency
    ? `${formatNumber(askingPrice, locale)} ${listing.currency}`
    : t('priceOnRequest'));

  return (
    <article
      data-testid="marketplace-listing"
      className={`group relative grid min-w-0 grid-cols-[min(29%,96px)_minmax(0,1fr)] gap-x-3 overflow-hidden rounded-[20px] border border-[#E4DCCD] bg-white p-4 text-slate-900 transition hover:border-slate-400 hover:shadow-[0_12px_35px_-28px_rgba(15,23,42,0.4)] ${row ? 'md:grid-cols-[20%_minmax(0,1fr)_23%] md:gap-x-5 md:p-5' : ''}`}
    >
      <div className={`col-span-2 flex min-h-11 flex-wrap items-center gap-2 pb-2 pr-12 text-xs font-bold ${row ? 'md:col-span-1 md:col-start-2 md:row-start-1 md:min-h-0 md:pr-0' : ''}`}>
        <span className="rounded-md bg-[#F5F1E9] px-2 py-1 text-slate-800">{tCategory(`categories.${listing.type}.label`)}</span>
        {listing.status === 'showcase_ready' && <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-700">{t('published')}</span>}
      </div>

      <div className={`col-start-1 row-span-2 row-start-2 min-h-24 min-w-0 overflow-hidden rounded-xl bg-[#F5F1E9] ${row ? 'md:row-span-3 md:row-start-1 md:min-h-40' : ''}`}>
        {photo ? (
          <button type="button" aria-label={t('viewImage')} onClick={() => onOpen(listing)} className="relative block h-full w-full text-slate-900 focus-visible:outline-offset-[-4px]">
            <Image src={photo.url} unoptimized={!canOptimizeImage(photo.url)} alt={photo.alt || listing.title} fill className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" sizes="(max-width: 767px) 96px, 180px" />
          </button>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-2 text-center text-xs font-medium text-slate-600">
            <ImageOff size={22} aria-hidden="true" />
            {t('noPhoto')}
          </div>
        )}
      </div>
      <button
        type="button"
        onClick={toggleFavorite}
        aria-label={isFavorite ? tc('favRemove') : tc('favAdd')}
        aria-pressed={isFavorite}
        className={`absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E4DCCD] bg-white/95 text-slate-900 shadow-sm ${row ? 'md:left-7 md:right-auto md:top-7' : ''}`}
      >
        <Star size={18} className={isFavorite ? 'fill-amber-300 text-slate-900' : ''} aria-hidden="true" />
      </button>

      <div className="col-start-2 row-start-2 min-w-0 [overflow-wrap:anywhere]">
        <h3 className="text-base font-extrabold leading-snug tracking-tight text-slate-900 md:text-lg">
          <button type="button" onClick={() => onOpen(listing)} className="min-h-11 w-full text-left text-slate-900 hover:underline">
            <span className="line-clamp-2">{listing.title}</span>
          </button>
        </h3>
        <p className="mt-1 flex items-start gap-1 text-[13px] leading-5 text-slate-700">
          <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{listing.city}{listing.district ? `, ${listing.district}` : ''}</span>
        </p>
      </div>

      <div className={`col-start-2 row-start-3 min-w-0 pt-2 [overflow-wrap:anywhere] ${row ? 'md:col-start-3 md:row-span-2 md:row-start-1 md:self-end md:pb-2' : ''}`}>
        <p className="text-xs font-medium text-slate-600">{t('askingPrice')}</p>
        <p data-testid="listing-asking-price" className="text-xl font-black tracking-tight text-slate-900">{price}</p>
      </div>

      <div className={`col-span-2 min-w-0 [overflow-wrap:anywhere] ${row ? 'md:col-span-1 md:col-start-2 md:row-start-3' : ''}`}>
        {(listing.sector || area !== null) && (
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] font-semibold text-slate-700">
            {listing.sector && <span>{getSectorLabel(listing.sector, locale)}</span>}
            {area !== null && <span>{t('facts.area')} {formatNumber(area, locale)} m²</span>}
          </p>
        )}
        {listing.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-700">{listing.description}</p>}
        {facts.length > 0 && (
          <dl className={`mt-3 grid gap-y-1 border-t border-[#EFE9DE] pt-3 ${row ? 'md:grid-cols-3 md:gap-x-3' : ''}`}>
            {facts.map(({ key, value }) => (
              <div key={key} className={`flex min-w-0 justify-between gap-x-2 ${row ? 'md:flex-col md:gap-y-1' : ''}`}>
                <dt className="text-[13px] text-slate-600">{t(`facts.${key}`)}</dt>
                <dd className={`text-right tabular-nums ${row ? 'md:text-left' : ''} ${value === null ? 'text-[13px] text-slate-600' : 'text-sm font-bold text-slate-900'}`}>
                  {value === null ? t('notProvided') : `${formatNumber(value, locale)} AZN`}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {(facts.length > 0 || area !== null) && <p className="mt-2 text-[13px] leading-relaxed text-slate-600">{t('declared')}</p>}
      </div>

      <button
        type="button"
        onClick={() => onOpen(listing)}
        className={`col-span-2 mt-4 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full border border-[#D5CABB] bg-white px-4 py-2 text-sm font-bold text-slate-900 hover:border-slate-900 ${row ? 'md:col-span-1 md:col-start-3 md:row-start-3 md:mt-2 md:justify-self-start' : ''}`}
      >
        {t('viewListing')}<ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </article>
  );
}
