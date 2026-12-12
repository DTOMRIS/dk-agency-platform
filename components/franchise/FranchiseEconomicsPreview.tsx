'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { calcRoi, ROI_DEFAULTS } from '@/lib/data/franchiseRoi';
import { AZ_NUMBER_LOCALE } from '@/lib/i18n/format';
import s from './franchiseSaas.module.css';

const money = (value: number) => `${value.toLocaleString(AZ_NUMBER_LOCALE)} ₼`;
const maximum = 20;
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export default function FranchiseEconomicsPreview({ href }: { href: string }) {
  const t = useTranslations('franchiseSaas');
  const roi = useTranslations('franchiseRoi');
  const [royalty, setRoyalty] = useState<number>(ROI_DEFAULTS.royaltyPercent);
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const result = calcRoi({ ...ROI_DEFAULTS, royaltyPercent: royalty });
  const assumptions = [
    [roi('fields.revenue.label'), money(ROI_DEFAULTS.revenue)],
    [roi('fields.marginPercent.label'), `${ROI_DEFAULTS.marginPercent}%`],
    [roi('fields.opex.label'), money(ROI_DEFAULTS.opex)],
    [roi('fields.adFundPercent.label'), `${ROI_DEFAULTS.adFundPercent}%`],
    [roi('totalInvestment'), money(result.investment)],
  ];

  return (
    <section className={s.economics} aria-labelledby="economics-title" id="franchise-economics">
      <div className={s.wrap}>
        <div>
          <p className={s.kicker}>{t('finance.eyebrow')}</p>
          <h2 id="economics-title">{t('finance.title')}</h2>
          <p className={s.body}>{t('finance.description')}</p>
          <p className={s.caption}>{t('sample')}</p>
          <dl className={s.assumptions}>
            {assumptions.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={s.calculator}>
          <div className={s.sliderTitle}>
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
            onChange={(e) => setRoyalty(e.currentTarget.valueAsNumber)}
            className={s.slider}
            id="franchise-royalty"
            data-testid="franchise-royalty"
          />
          <div className={s.bounds} aria-hidden="true">
            <span>0%</span>
            <span>{maximum}%</span>
          </div>
          <dl className={s.totals} aria-live="polite" aria-atomic="true">
            <div>
              <dt>{roi('results.royaltyAdFund')}</dt>
              <dd>{money(result.royaltyAdFund)}</dd>
            </div>
            <div className={s.profit}>
              <dt>{roi('results.netProfit')}</dt>
              <dd data-testid="franchise-profit">{money(result.netProfit)}</dd>
            </div>
            <div>
              <dt>{roi('results.payback')}</dt>
              <dd data-testid="franchise-payback">
                {Number.isFinite(result.paybackMonths)
                  ? t('finance.months', { count: Math.round(result.paybackMonths) })
                  : roi('noProfit')}
              </dd>
            </div>
          </dl>
          <div className={s.calcActions}>
            <Link
              href={`${href}?royalty=${royalty}`}
              prefetch={false}
              data-testid="franchise-open-roi"
              className={s.primary}
            >
              {t('finance.open')}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <button
              type="button"
              data-testid="franchise-reset"
              onClick={() => setRoyalty(ROI_DEFAULTS.royaltyPercent)}
            >
              <RotateCcw size={15} aria-hidden="true" />
              {t('finance.reset')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
