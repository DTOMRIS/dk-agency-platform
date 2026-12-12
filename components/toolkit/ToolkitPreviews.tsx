'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileSpreadsheet,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { getExcelTemplate } from '@/lib/excel-templates/catalog';
import { formatNumber } from '@/lib/i18n/format';
import { FOOD_COST_EXAMPLE, usableLineCost } from '@/lib/toolkit/food-cost';
import s from './toolkitDirectory.module.css';

const { ingredients, menuPrice } = FOOD_COST_EXAMPLE;
const costs = ingredients.map((line) => usableLineCost(line) ?? 0);
const portionCost = costs.reduce((sum, cost) => sum + cost, 0);

export function CostPreview({ ready }: { ready: boolean }) {
  const locale = normalizeLocale(useLocale());
  const t = useTranslations('toolkitStudio');
  const tc = useTranslations('innerV2.common');
  const food = useTranslations('toolkit.foodCost');
  const [price, setPrice] = useState<number>(menuPrice);
  const share = (100 * portionCost) / price;
  const money = (value: number) =>
    `${formatNumber(value, locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₼`;

  return (
    <section className={s.cost} aria-labelledby="toolkit-cost-title" data-testid="toolkit-cost">
      <div className={s.recipe}>
        <header>
          <div>
            <h2 id="toolkit-cost-title">{t('dish')}</h2>
            <p>{t('sample')}</p>
          </div>
          <button
            type="button"
            aria-label={tc('reset.example')}
            title={tc('reset.example')}
            data-testid="toolkit-cost-reset"
            disabled={!ready}
            onClick={() => setPrice(menuPrice)}
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        </header>
        <div className={s.summary}>
          <div
            className={s.ring}
            style={{
              background: `conic-gradient(var(--red-ui) ${Math.min(100, share)}%, #e4edf6 0)`,
            }}
          >
            <div>
              <span>{food('statFoodCost')}</span>
              <strong data-testid="toolkit-cost-share" aria-live="polite">
                {formatNumber(share, locale, { maximumFractionDigits: 1 })}%
              </strong>
            </div>
          </div>
          <dl>
            {ingredients.map((line, index) => (
              <div key={index}>
                <dt>{food(`defaultIng${index + 1}Name`)}</dt>
                <dd>{money(costs[index])}</dd>
              </div>
            ))}
            <div>
              <dt>{food('statPortionCost')}</dt>
              <dd>{money(portionCost)}</dd>
            </div>
          </dl>
        </div>
        <Link className={s.open} href={withLocale(locale, '/toolkit/food-cost')}>
          {t('openCost')}
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className={s.price}>
        <div>
          <span>{t('menuPrice')}</span>
          <div className={s.stepper} role="group" aria-label={t('menuPrice')}>
            <button
              type="button"
              disabled={!ready || price <= 1}
              onClick={() => setPrice(price - 1)}
              data-testid="toolkit-cost-down"
              aria-label={t('lower')}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <output>{price} ₼</output>
            <button
              type="button"
              disabled={!ready}
              onClick={() => setPrice(price + 1)}
              data-testid="toolkit-cost-up"
              aria-label={t('raise')}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div>
          <span>{t('remaining')}</span>
          <strong data-testid="toolkit-cost-left">{money(price - portionCost)}</strong>
        </div>
      </div>
    </section>
  );
}

const samples = ['menfeet-zerer-12-ay', 'anbar-ve-maya-deyeri', 'isci-xerci'] as const;
type Sample = (typeof samples)[number];

export function ExcelPreview({ ready }: { ready: boolean }) {
  const locale = normalizeLocale(useLocale());
  const t = useTranslations('excelTemplates');
  const ts = useTranslations('toolkitStudio');
  const tc = useTranslations('innerV2.common');
  const [selected, setSelected] = useState<Sample>(samples[0]);
  const template = getExcelTemplate(selected);
  const image = useRef<HTMLDivElement>(null);
  const name = t(`items.${selected}.title`);

  useEffect(() => {
    const target = image.current;
    if (!target || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.12) return;
        target.dataset.entered = 'true';
        observer.disconnect();
      },
      { threshold: 0.12, rootMargin: '0px 0px -64px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`${s.wrap} ${s.excel}`} aria-labelledby="tk-xls-title">
      <div className={s.excelIntro}>
        <p className={s.kicker}>{t('eyebrow')}</p>
        <h2 id="tk-xls-title">{t('bandTitle')}</h2>
        <p>{ts('members')}</p>
        <ul id="toolkit-template-benefits" aria-live="polite">
          {(['b1', 'b2', 'b3'] as const).map((key) => (
            <li key={key}>
              <Check size={21} aria-hidden="true" />
              {t(`items.${selected}.${key}`)}
            </li>
          ))}
        </ul>
        <Link
          href={withLocale(locale, '/toolkit/excel-sablonlar')}
          className={s.primary}
          data-testid="toolkit-excel-band"
        >
          {t('bandCta')} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <div className={s.templates} ref={image}>
        <div className={s.workbook}>
          <header>
            <FileSpreadsheet size={24} aria-hidden="true" />
            <div>
              <h3>{name}</h3>
              <p>{tc('sample')}</p>
            </div>
          </header>
          {template?.preview && (
            <Image
              key={template.preview}
              src={template.preview}
              width={1000}
              height={706}
              sizes="(max-width: 750px) 95vw, 560px"
              alt={t('previewAlt', { name })}
            />
          )}
        </div>
        <div className={s.picker} role="group" aria-label={t('eyebrow')}>
          {samples.map((slug) => (
            <button
              key={slug}
              type="button"
              aria-pressed={selected === slug}
              aria-controls="toolkit-template-benefits"
              data-testid={`toolkit-excel-${slug}`}
              disabled={!ready}
              onClick={() => setSelected(slug)}
            >
              {ts(`tabs.${slug}`)}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
