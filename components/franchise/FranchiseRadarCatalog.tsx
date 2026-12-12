'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  ArrowUpRight,
  Beef,
  Check,
  ChevronDown,
  Coffee,
  GraduationCap,
  IceCream,
  Sandwich,
  Search,
  Store,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  getAllBrands,
  ACTIVE_SECTORS,
  type FranchiseBrand,
  type FranchiseSector,
} from '@/lib/data/franchiseDirectory';
import { trackFranchiseRadar } from '@/lib/analytics/franchiseEvents';
import { formatNumber } from '@/lib/i18n/format';
import FranchiseLeadModal from './FranchiseLeadModal';
import { useFranchiseReady } from './useFranchiseReady';
import s from './franchiseTools.module.css';

const icons: Record<string, LucideIcon> = {
  Beef,
  Sandwich,
  Coffee,
  IceCream,
  GraduationCap,
  Store,
};
const catalog = getAllBrands();
const sectors = ['all', ...ACTIVE_SECTORS] as const;
type Sector = 'all' | FranchiseSector;

function hasUSRange(brand: FranchiseBrand): brand is FranchiseBrand & {
  investmentMinUsd: number;
  investmentMaxUsd: number;
} {
  return (
    brand.investmentVerified &&
    brand.referenceMarket === 'US' &&
    brand.investmentMinUsd !== null &&
    brand.investmentMaxUsd !== null
  );
}

// The comparison is catalog-wide, independent of the search. All ranges share a zero origin.
const published = catalog
  .filter(hasUSRange)
  .sort((a, b) => a.investmentMinUsd - b.investmentMinUsd);
const ceiling = Math.max(1, ...published.map((brand) => brand.investmentMaxUsd));
const position = (value: number) => (100 * value) / ceiling + '%';

export default function FranchiseRadarCatalog() {
  const t = useTranslations('franchiseRadar');
  const ui = useTranslations('franchiseTools.radar');
  const locale = useLocale();
  const ready = useFranchiseReady();
  const [sector, setSector] = useState<Sector>('all');
  const [active, setActive] = useState<FranchiseBrand | null>(null);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const [verified, setVerified] = useState(false);
  const [showRanges, setShowRanges] = useState(false);

  useEffect(() => {
    trackFranchiseRadar({ action: 'view' });
  }, []);

  const money = (value: number) => '$' + formatNumber(value, locale);
  const range = (brand: (typeof published)[number]) =>
    money(brand.investmentMinUsd) + ' – ' + money(brand.investmentMaxUsd);
  const fold = (str: string) =>
    str
      .normalize('NFKD')
      .toLowerCase()
      .replace(/[\p{M}\p{P}\s]/gu, '')
      .replaceAll('ı', 'i');
  const term = fold(query);
  const filtered = (verified ? published : catalog).filter((brand) =>
    fold(brand.brandName).includes(term)
  );
  const brands = filtered.filter((brand) => sector === 'all' || brand.sector === sector);

  function selectSector(next: Sector) {
    setSector(next);
    if (next !== 'all') trackFranchiseRadar({ action: 'filter', sector: next });
  }

  return (
    <>
      <div className={s.radarHero}>
        <header>
          <p className={s.eyebrow}>{t('hero.badge')}</p>
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.subtitle')}</p>
          <div role="search" className={s.search}>
            <Search size={20} aria-hidden="true" />
            <input
              ref={search}
              type="search"
              data-testid="radar-search"
              aria-label={ui('search')}
              aria-controls="radar-catalog"
              placeholder={ui('search')}
              disabled={!ready}
              value={query}
              autoComplete="off"
              onChange={(e) => setQuery(e.currentTarget.value)}
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  search.current?.focus();
                }}
                aria-label={ui('clear')}
              >
                <X size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </header>

        {published.length > 0 && (
          <section className={s.market} aria-labelledby="radar-market-title">
            <div className={s.comparison}>
              <h2 id="radar-market-title">{ui('comparison')}</h2>
              <button
                type="button"
                className={s.reveal}
                aria-expanded={showRanges}
                disabled={!ready}
                aria-controls="radar-ranges"
                onClick={() => setShowRanges(!showRanges)}
              >
                {ui('comparison')} <ChevronDown size={18} aria-hidden="true" />
              </button>
              <div className={s.ranges} id="radar-ranges" data-open={showRanges}>
                <dl>
                  {published.map((brand) => (
                    <div key={brand.slug}>
                      <dt>{brand.brandName}</dt>
                      <dd className={s.track} aria-hidden="true">
                        <span
                          style={{
                            marginLeft: position(brand.investmentMinUsd),
                            width: position(brand.investmentMaxUsd - brand.investmentMinUsd),
                          }}
                        />
                      </dd>
                      <dd>{range(brand)}</dd>
                    </div>
                  ))}
                </dl>
                <p>{ui('territory')}</p>
              </div>
            </div>
            <button
              className={s.verified}
              type="button"
              data-testid="radar-verified"
              aria-pressed={verified}
              aria-controls="radar-catalog"
              disabled={!ready}
              onClick={() => setVerified(!verified)}
            >
              <span>{verified && <Check size={15} aria-hidden="true" />}</span>
              {ui('onlyPublished')}
            </button>
          </section>
        )}
      </div>
      <section className={s.catalog} id="radar-catalog" aria-labelledby="radar-result-count">
        <div className={s.filters} role="group" aria-label={ui('filter')}>
          {sectors.map((key) => (
            <button
              type="button"
              key={key}
              disabled={!ready}
              onClick={() => selectSector(key)}
              data-testid={'radar-sector-' + key}
              aria-pressed={key === sector}
            >
              {key === 'all' ? t('filters.all') : t(`sectors.${key}`)}
            </button>
          ))}
        </div>
        <h2 id="radar-result-count" aria-live="polite">
          {ui('count', { count: brands.length })}
        </h2>
        {brands.length === 0 && (
          <button
            className={s.clear}
            type="button"
            onClick={() => {
              setVerified(false);
              setQuery('');
              setSector('all');
              search.current?.focus();
            }}
          >
            {ui('reset')}
          </button>
        )}
        {brands.map((brand) => {
          const Icon = icons[brand.iconCategory] ?? Store;
          return (
            <article className={s.brand} key={brand.slug} data-testid={'radar-brand-' + brand.slug}>
              <div className={s.identity}>
                <span>
                  <Icon size={23} aria-hidden="true" />
                </span>
                <div>
                  <h3>{brand.brandName}</h3>
                  <p>
                    {t(`sectors.${brand.sector}`)} · {brand.origin}
                    {brand.founded && ' · ' + brand.founded}
                  </p>
                </div>
              </div>
              <div className={s.facts}>
                <p>{hasUSRange(brand) ? ui('comparison') : t('card.investment')}</p>
                <strong>{hasUSRange(brand) ? range(brand) : ui('ask')}</strong>
                <p>{ui('confirmModel', { model: t(`entryModel.${brand.entryModel}`) })}</p>
              </div>
              <div className={s.evidence}>
                <p>
                  {ui('checked')} <time dateTime={brand.checkedAt}>{brand.checkedAt}</time>
                </p>
                <a
                  href={brand.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={'radar-source-' + brand.slug}
                >
                  {ui(brand.referenceMarket === 'US' ? 'usSource' : 'source')}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActive(brand)}
                  data-testid={'radar-interest-' + brand.slug}
                  disabled={!ready}
                >
                  {t('card.interested')} <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      <p className={s.disclaimer}>{t('disclaimer')}</p>
      {active && (
        <FranchiseLeadModal
          brandSlug={active.slug}
          brandName={active.brandName}
          onClose={() => setActive(null)}
        />
      )}
    </>
  );
}
