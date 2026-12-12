'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowUpRight, ChevronDown, RotateCcw } from 'lucide-react';
import { calcRoi, ROI_DEFAULTS } from '@/lib/data/franchiseRoi';
import { formatNumber } from '@/lib/i18n/format';
import { useFranchiseReady } from './useFranchiseReady';
import s from './franchiseSaas.module.css';

const maximum = 20;

// The horizontal axis is the royalty rate, not a time series. Every bar is a
// scenario from the same calculator, including losses below the zero line.
const scenarios = Array.from({ length: maximum + 1 }, (_, royaltyPercent) =>
  calcRoi({ ...ROI_DEFAULTS, royaltyPercent })
);
const peak = Math.max(0, ...scenarios.map(({ netProfit }) => netProfit));
const trough = Math.min(0, ...scenarios.map(({ netProfit }) => netProfit));
const height = (value: number) => `${(100 * Math.abs(value)) / (peak - trough || 1)}%`;

export default function FranchiseEconomicsPreview({ href }: { href: string }) {
  const t = useTranslations('franchiseSaas');
  const roi = useTranslations('franchiseRoi');
  const locale = useLocale();
  const [royalty, setRoyalty] = useState<number>(ROI_DEFAULTS.royaltyPercent);
  const ready = useFranchiseReady();
  const money = (value: number) => `${formatNumber(value, locale)} ₼`;
  const result = scenarios[royalty];
  const assumptions = [
    [roi('fields.revenue.label'), money(ROI_DEFAULTS.revenue)],
    [roi('fields.marginPercent.label'), `${ROI_DEFAULTS.marginPercent}%`],
    [roi('fields.opex.label'), money(ROI_DEFAULTS.opex)],
    [roi('fields.adFundPercent.label'), `${ROI_DEFAULTS.adFundPercent}%`],
    [roi('totalInvestment'), money(result.investment)],
    [roi('results.royaltyAdFund'), money(result.royaltyAdFund)],
  ];

  return (
    <section className={s.economics} aria-labelledby="economics-title" id="franchise-economics">
      <header className={s.panelHeader}>
        <div>
          <h2 id="economics-title">{t('finance.title')}</h2>
          <p>{t('sample')}</p>
        </div>
        <button
          type="button"
          className={s.reset}
          data-testid="franchise-reset"
          aria-label={t('finance.reset')}
          title={t('finance.reset')}
          onClick={() => setRoyalty(ROI_DEFAULTS.royaltyPercent)}
          disabled={!ready}
        >
          <RotateCcw size={18} aria-hidden="true" />
        </button>
      </header>
      <dl className={s.totals} aria-live="polite" aria-atomic="true">
        <div>
          <dt>{roi('results.netProfit')}</dt>
          <dd data-testid="franchise-profit">{money(result.netProfit)}</dd>
        </div>
        <div>
          <dt>{t('finance.payback')}</dt>
          <dd data-testid="franchise-payback">
            {Number.isFinite(result.paybackMonths)
              ? t('finance.months', { count: Math.round(result.paybackMonths) })
              : roi('noProfit')}
          </dd>
        </div>
      </dl>
      <div className={s.graph}>
        <div className={s.bars} data-testid="franchise-profit-chart" aria-hidden="true">
          {scenarios.map(({ netProfit }, rate) => (
            <span
              key={rate}
              data-selected={rate === royalty}
              data-loss={netProfit < 0}
              style={{
                top: height(peak - Math.max(netProfit, 0)),
                height: height(netProfit),
              }}
            />
          ))}
          <i style={{ top: height(peak) }} />
        </div>
        <div className={s.rate}>
          <label htmlFor="franchise-royalty">{roi('fields.royaltyPercent.label')}</label>
          <strong>{royalty}%</strong>
        </div>
        <input
          type="range"
          disabled={!ready}
          min={0}
          max={maximum}
          step={1}
          value={royalty}
          aria-valuetext={`${royalty}%`}
          aria-describedby="franchise-royalty-description"
          onChange={(event) => setRoyalty(event.currentTarget.valueAsNumber)}
          className={s.slider}
          id="franchise-royalty"
          data-testid="franchise-royalty"
          style={{ backgroundSize: `${(royalty / maximum) * 100}% 5px, 100% 5px` }}
        />
        <div className={s.ticks} aria-hidden="true">
          <span>0%</span>
          <span>{maximum}%</span>
        </div>
      </div>
      <footer className={s.panelFooter}>
        <details>
          <summary data-testid="franchise-assumptions">
            {t('finance.assumptions')}
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className={s.assumptions}>
            <p id="franchise-royalty-description">{t('finance.description')}</p>
            <dl>
              {assumptions.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </details>
        <Link href={`${href}?royalty=${royalty}`} prefetch={false} data-testid="franchise-open-roi">
          {t('finance.open')}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </footer>
    </section>
  );
}
