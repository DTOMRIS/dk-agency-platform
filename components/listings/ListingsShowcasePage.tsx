'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight, Briefcase, ChevronDown, PackageSearch, Search, SlidersHorizontal } from 'lucide-react';
import DevirAssessment from '@/components/listings/DevirAssessment';
import ListingCard from '@/components/listings/ListingCard';
import ListingModal from '@/components/listings/ListingModal';
import BooksPromo from '@/components/books/BooksPromo';
import { CITY_OPTIONS, LISTING_CATEGORIES, PRICE_RANGE_OPTIONS, type ListingCategory } from '@/lib/data/listingCategories';
import type { MockListing } from '@/lib/data/mockListings';
import { getAllSectors } from '@/lib/data/listingSectors';
import PageBack from '@/components/inner/PageBack';
import home from '@/components/home/v2/homeV2.module.css';
import s from '@/components/inner/inner.module.css';

type FilterType = 'all' | ListingCategory;
function normalizeCityForQuery(city: string) {
  return CITY_OPTIONS.find(option => option.label === city)?.value ?? city.toLowerCase();
}
export default function ListingsShowcasePage() {
  const t = useTranslations('devir');
  const tm = useTranslations('marketplace');
  const tc = useTranslations('createListing');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = (searchParams.get('type') || 'all') as FilterType;
  const sector = searchParams.get('sector') || 'all';
  const city = searchParams.get('city') || 'all';
  const priceRange = searchParams.get('price') || 'all';
  const urlSearch = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState<MockListing[]>([]);
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [activeListing, setActiveListing] = useState<MockListing | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  useEffect(() => { setSearchQuery(urlSearch); }, [urlSearch]);
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true); setLoadError(false);
      try {
        const response = await fetch(`/api/listings?showcase=true&locale=${locale}&limit=500`);
        if (!response.ok) throw new Error('load');
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== 'object' || ('success' in payload && payload.success === false) || !('data' in payload) || !Array.isArray(payload.data)) throw new Error('shape');
        if (!cancelled) setListings(payload.data as MockListing[]);
      } catch { if (!cancelled) { setListings([]); setLoadError(true); } }
      finally { if (!cancelled) setLoading(false); }
    }
    void load();
    return () => { cancelled = true; };
  }, [locale, retry]);
  const updateFilter = (key: string, value: string, replace = false) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === 'all') params.delete(key); else params.set(key, value);
    const next = `${pathname}${params.size ? `?${params}` : ''}`;
    if (replace) router.replace(next, { scroll: false }); else router.push(next, { scroll: false });
  };
  const handleReset = () => { setSearchQuery(''); router.push(pathname, { scroll: false }); };
  const filtered = useMemo(() => {
    const range = PRICE_RANGE_OPTIONS.find(item => item.value === priceRange) ?? PRICE_RANGE_OPTIONS[0];
    const query = searchQuery.toLocaleLowerCase().trim();
    return listings.filter(listing =>
      listing.isShowcase && listing.status === 'showcase_ready'
      && (type === 'all' || listing.type === type)
      && (sector === 'all' || listing.sector === sector)
      && (city === 'all' || normalizeCityForQuery(listing.city) === city)
      && (priceRange === 'all' || listing.price >= range.min && (range.max === null || listing.price <= range.max))
      && (!query || `${listing.title} ${listing.description || ''}`.toLocaleLowerCase().includes(query))
    );
  }, [listings, type, sector, city, priceRange, searchQuery]);
  const href = (path: string) => locale === 'az' ? path : `/${locale}${path}`;
  const count = [type !== 'all', sector !== 'all', city !== 'all', priceRange !== 'all', !!searchQuery.trim()].filter(Boolean).length;
  const field = 'mt-2 min-h-11 w-full min-w-0 rounded-xl border border-[#D5CABB] bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-slate-800 focus:ring-2 focus:ring-[#F4B8C3]';
  const postLink = (
    <Link href={href('/ilan-ver')} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-dk-red-strong px-4 py-2 text-sm font-bold text-white hover:bg-dk-red-deep">
      {t('ctaPost')}<ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
  return <div className={s.page}>
    <div className={home.wrap}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 py-2 md:py-3">
        <PageBack inline />
        <nav aria-label={tm('resources')} className="flex flex-wrap items-center gap-x-3 text-xs font-semibold text-slate-700 md:gap-x-5">
          <Link href={href('/kitablar')} className="inline-flex min-h-11 items-center gap-1.5 text-slate-900 underline">{tm('allBooks')}<ArrowRight size={13} aria-hidden="true" /></Link>
          <Link href={href('/is-elanlari')} className="inline-flex min-h-11 items-center gap-1.5 text-slate-900">{tm('jobs')}<ArrowRight size={13} aria-hidden="true" /></Link>
        </nav>
      </div>
      <header className="flex flex-col justify-between gap-3 border-b border-[#E4DCCD] pb-3 lg:flex-row lg:items-center lg:gap-5 lg:pb-5">
        <div className="min-w-0 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#9D233A]">{tm('eyebrow')}</p>
          <h1 className="mt-2 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.12] tracking-tight text-slate-900">{tm('title')}</h1>
          <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-slate-700 sm:block">{tm('intro')}</p>
        </div>
        <div className="flex flex-wrap gap-2 lg:shrink-0">
          {postLink}
          <Link href={href('/b2b-panel/ilanlarim')} className="inline-flex min-h-11 items-center rounded-full border border-[#D5CABB] bg-white px-4 py-2 text-sm font-bold text-slate-900">{t('ctaMyListings')}</Link>
        </div>
      </header>
      <div className="mt-3 grid min-w-0 gap-3 lg:mt-5 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[265px_minmax(0,1fr)]">
        <aside className="min-w-0" aria-label={tm('filters')}>
          <button type="button" data-testid="marketplace-filter-toggle" aria-controls="marketplace-filters" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(value => !value)} className="flex min-h-12 w-full items-center justify-between rounded-2xl border border-[#D5CABB] bg-white px-4 py-3 text-sm font-bold text-slate-900 lg:hidden"><span className="flex items-center gap-2"><SlidersHorizontal size={17} aria-hidden="true" />{tm('filters')}{count > 0 ? ` (${count})` : ''}</span><ChevronDown size={17} className={filtersOpen ? 'rotate-180' : ''} aria-hidden="true" /></button>
          <div id="marketplace-filters" data-testid="marketplace-filters" className={`${filtersOpen ? 'block' : 'hidden'} mt-3 rounded-2xl border border-[#E4DCCD] bg-white p-5 lg:sticky lg:top-24 lg:mt-0 lg:block`}>
            <div className="flex min-h-11 items-center justify-between gap-3">
              <h2 className="font-extrabold text-slate-900">{tm('filters')}</h2>
              {count > 0 && <button type="button" onClick={handleReset} className="min-h-11 text-xs font-semibold text-slate-700 underline">{t('filterReset')}</button>}
            </div>
            <div className="space-y-4">
              <label className="block text-xs font-bold text-slate-900">{tm('search')}<span className="relative block"><Search size={15} className="pointer-events-none absolute left-3 top-[23px] text-slate-500" aria-hidden="true" /><input aria-label={tm('search')} type="search" value={searchQuery} onChange={event => { setSearchQuery(event.target.value); updateFilter('q', event.target.value, true); }} placeholder={tm('searchPlaceholder')} className={`${field} pl-9`} /></span></label>
              <label className="block text-xs font-bold text-slate-900">{tm('category')}<select aria-label={tm('category')} value={type} onChange={event => updateFilter('type', event.target.value)} className={field}><option value="all">{t('filterAll')}</option>{LISTING_CATEGORIES.map(category => <option key={category.id} value={category.id}>{tc(`categories.${category.id}.label`)}</option>)}</select></label>
              <label className="block text-xs font-bold text-slate-900">{tm('sector')}<select aria-label={tm('sector')} value={sector} onChange={event => updateFilter('sector', event.target.value)} className={field}><option value="all">{t('filterAllSectors')}</option>{getAllSectors(locale as 'az' | 'en' | 'ru' | 'tr').map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
              <label className="block text-xs font-bold text-slate-900">{tm('city')}<select aria-label={tm('city')} value={city} onChange={event => updateFilter('city', event.target.value)} className={field}>{CITY_OPTIONS.map(item => <option key={item.value} value={item.value}>{item.value === 'all' ? tm('allCities') : item.label}</option>)}</select></label>
              <label className="block text-xs font-bold text-slate-900">{tm('budget')}<select aria-label={tm('budget')} value={priceRange} onChange={event => updateFilter('price', event.target.value)} className={field}>{PRICE_RANGE_OPTIONS.map(item => <option key={item.value} value={item.value}>{item.value === 'all' ? tm('anyBudget') : item.label}</option>)}</select></label>
            </div>
            <button type="button" onClick={() => setFiltersOpen(false)} className="mt-5 min-h-11 w-full rounded-full border border-slate-500 px-4 py-3 text-sm font-bold text-slate-900 lg:hidden">{loading ? tm('loading') : loadError ? tm('results') : tm('showResults', { count: filtered.length })}</button>
          </div>
        </aside>
        <section className="min-w-0" aria-labelledby="marketplace-results-title" data-testid="marketplace-results">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <h2 id="marketplace-results-title" className="text-xl font-extrabold tracking-tight text-slate-900">{tm('results')}</h2>
              <p role="status" className="text-xs text-slate-600">
                {loading ? tm('loading') : loadError ? null : t('activeCount', { count: filtered.length })}
              </p>
            </div>
            {!loading && !loadError && filtered.length > 0 && <span className="text-xs text-slate-600">{tm('dataNote')}</span>}
          </div>
          {loading ? (
            <div aria-hidden="true" className="space-y-4">
              {[1, 2, 3].map(item => <div key={item} className="h-52 rounded-[20px] border border-[#E4DCCD] bg-[#EFE9DE] motion-safe:animate-pulse" />)}
            </div>
          ) : loadError ? (
            <div role="alert" className="rounded-2xl border border-[#E4DCCD] bg-white p-8 text-slate-900">
              <p>{t('loadingError')}</p>
              <button type="button" onClick={() => setRetry(value => value + 1)} className="mt-4 min-h-11 rounded-full border border-slate-400 px-5 py-2 text-sm font-bold text-slate-900">{tm('retry')}</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-[20px] border border-[#E4DCCD] bg-white px-5 py-8 text-center md:py-12">
              <PackageSearch size={32} className="mx-auto text-slate-600" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-slate-900">{count > 0 ? t('emptyTitle') : tm('emptyCatalog')}</h3>
              <p className="mb-4 mt-2 text-sm text-slate-700">{count > 0 ? t('emptyBody') : tm('emptyCatalogBody')}</p>
              {count > 0 ? (
                <button type="button" onClick={handleReset} className="min-h-11 rounded-full border border-slate-400 px-5 py-2 text-sm font-bold text-slate-900">{t('filterReset')}</button>
              ) : postLink}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map(listing => <ListingCard key={listing.id} listing={listing} onOpen={setActiveListing} tone="v2" />)}
            </div>
          )}
        </section>
      </div>
      <section className="mt-10 grid min-w-0 gap-5 border-t border-[#E4DCCD] pt-6 lg:grid-cols-2" aria-label={tm('resources')}>
        <div className="min-w-0"><DevirAssessment /></div>
        <div className="min-w-0 rounded-[22px] border border-[#E4DCCD] bg-[#F3EDE3] p-5"><p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-700">{tm('resources')}</p><BooksPromo bookKey="ozRestoranin" /><div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold text-slate-900"><Link href={href('/kitablar')} className="inline-flex min-h-11 items-center gap-2 underline">{tm('allBooks')}<ArrowRight size={15} /></Link><Link href={href('/is-elanlari')} className="inline-flex min-h-11 items-center gap-2 underline"><Briefcase size={15} />{tm('jobs')}</Link></div></div>
      </section>
    </div>
    <ListingModal listing={activeListing} onClose={() => setActiveListing(null)} tone="v2" />
  </div>;
}
