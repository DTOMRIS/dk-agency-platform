'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowDown, ArrowUp, ChevronDown, Info, MessageCircle } from 'lucide-react';
import { calcRoi, ROI_DEFAULTS, type RoiInput } from '@/lib/data/franchiseRoi';
import { formatNumber } from '@/lib/i18n/format';
import { parseDecimal } from '@/lib/toolkit/parse-decimal';
import DecimalInput from '@/components/toolkit/DecimalInput';
import ToolResetControls from '@/components/toolkit/ToolResetControls';
import { whatsappHref, WHATSAPP_LINK_REL } from '@/lib/contact-channels';
import { useFranchiseReady } from './useFranchiseReady';
import s from './franchiseTools.module.css';

const EMPTY: RoiInput = {
  revenue: 0,
  marginPercent: 0,
  opex: 0,
  royaltyPercent: 0,
  adFundPercent: 0,
  entryFee: 0,
  setupCost: 0,
  workingCapital: 0,
};

const operating = ['revenue', 'marginPercent', 'opex', 'royaltyPercent', 'adFundPercent'] as const;
const investment = ['entryFee', 'setupCost', 'workingCapital'] as const;

export default function RoiCalculator({ initialRoyalty }: { initialRoyalty?: number }) {
  const t = useTranslations('franchiseRoi');
  const ui = useTranslations('franchiseTools.roi');
  const finance = useTranslations('franchiseSaas.finance');
  const locale = useLocale();
  const ready = useFranchiseReady();
  const [inputs, setInputs] = useState<RoiInput>(() => ({
    ...ROI_DEFAULTS,
    royaltyPercent:
      typeof initialRoyalty === 'number' &&
      Number.isFinite(initialRoyalty) &&
      initialRoyalty >= 0 &&
      initialRoyalty <= 20
        ? initialRoyalty
        : ROI_DEFAULTS.royaltyPercent,
  }));
  const [period, setPeriod] = useState<'annual' | 'monthly'>('annual');
  // DecimalInput deliberately retains the last parseable value during editing.
  // Keep unreadable drafts separate so that the previous result cannot appear current.
  const [draftErrors, setDraftErrors] = useState<Partial<Record<keyof RoiInput, boolean>>>({});
  const [revision, setRevision] = useState(0);
  function reset(next: RoiInput) {
    setInputs(next);
    setDraftErrors({});
    // Clear invalid draft text even when its last numeric value already equals the preset.
    setRevision((previous) => previous + 1);
  }
  const invalid = (key: keyof RoiInput) =>
    draftErrors[key] ||
    !Number.isFinite(inputs[key]) ||
    inputs[key] < 0 ||
    (key.endsWith('Percent') && inputs[key] > 100);
  const result = calcRoi(inputs);
  const finite =
    [
      result.investment,
      result.grossProfit,
      result.royaltyAdFund,
      result.netProfit,
      result.roi,
    ].every(Number.isFinite) &&
    (result.netProfit <= 0 || Number.isFinite(result.paybackMonths));
  const error = [...operating, ...investment].some(invalid)
    ? ui('invalid')
    : !finite
      ? ui('overflow')
      : result.investment <= 0
        ? ui('missing')
        : null;
  const valid = !error;
  const money = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 2 }) + ' ₼';
  const roi = formatNumber(result.roi, locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  const annualReturn = valid ? (result.roi > 0 ? '+' : '') + roi + '%' : '–';
  const payback = !valid
    ? '–'
    : Number.isFinite(result.paybackMonths)
      ? finance('months', { count: Math.round(result.paybackMonths) })
      : t('noProfit');

  // Only the profit breakdown switches period. ROI, investment and payback keep their own units.
  const divisor = period === 'monthly' ? 12 : 1;
  const lines = [
    { key: 'grossProfit', value: result.grossProfit, label: t('results.grossProfit') },
    { key: 'royaltyAdFund', value: -result.royaltyAdFund, label: t('results.royaltyAdFund') },
    { key: 'opex', value: -inputs.opex, label: t('results.opex') },
    {
      key: 'netProfit',
      value: result.netProfit,
      label: period === 'monthly' ? ui('monthlyProfit') : t('results.netProfit'),
    },
  ];
  // Absolute lengths share one scale. Minus signs and colours distinguish deductions and losses.
  const peak = Math.max(...lines.map(({ value }) => Math.abs(value))) || 1;
  const fieldRow = (key: keyof RoiInput) => (
    <label key={key} className={s.field} data-testid={`roi-${key}`}>
      <span>
        {t(`fields.${key}.label`)}
        <small>
          {invalid(key)
            ? ui(key.endsWith('Percent') ? 'percentage' : 'amount')
            : t(`fields.${key}.hint`)}
        </small>
      </span>
      <span className={s.amount}>
        <DecimalInput
          key={revision}
          value={inputs[key]}
          aria-invalid={invalid(key)}
          aria-describedby={invalid(key) ? 'roi-error' : undefined}
          onInput={(event) => {
            const draft = event.currentTarget.value.trim();
            const unreadable = draft !== '' && parseDecimal(draft) === null;
            setDraftErrors((previous) =>
              !!previous[key] === unreadable ? previous : { ...previous, [key]: unreadable }
            );
          }}
          onValueChange={(value) => setInputs((prev) => ({ ...prev, [key]: value }))}
        />
        <span>{key.endsWith('Percent') ? '%' : '₼'}</span>
      </span>
    </label>
  );

  return (
    <>
      <header className={s.intro}>
        <div>
          <p className={s.eyebrow}>{t('badge')}</p>
          <h1>{ui('title')}</h1>
          <p>{ui('deck')}</p>
        </div>
        <fieldset disabled={!ready} className={s.controls}>
          <ToolResetControls
            snapshot={() => inputs}
            restore={reset}
            onClear={() => reset({ ...EMPTY })}
            onLoadExample={() => reset({ ...ROI_DEFAULTS })}
          />
        </fieldset>
      </header>

      <div className={s.workbench}>
        <a className={s.jump} href="#roi-results">
          <span>
            {ui('annualRoi')}
            <strong>{annualReturn}</strong>
          </span>
          <span>
            {ui('payback')}
            <strong>{payback}</strong>
          </span>
          <ArrowDown size={19} aria-hidden="true" />
        </a>

        <fieldset id="roi-inputs" className={s.inputs} data-testid="tool-inputs" disabled={!ready}>
          <section>
            <h2>
              <span aria-hidden="true">01</span>
              {t('sectionOperating')}
            </h2>
            {operating.map(fieldRow)}
          </section>
          <section>
            <h2>
              <span aria-hidden="true">02</span>
              {t('sectionInvestment')}
            </h2>
            {investment.map(fieldRow)}
            <div className={s.investment}>
              <span>{t('totalInvestment')}</span>
              <strong>{valid ? money(result.investment) : '–'}</strong>
            </div>
          </section>
        </fieldset>

        <aside
          id="roi-results"
          className={s.result}
          data-testid="tool-result-sheet"
          aria-live="polite"
        >
          <div className={s.sheet}>
            <header className={s.yield}>
              <div>
                <h2>{ui('annualRoi')}</h2>
                <strong data-testid="roi-value">{annualReturn}</strong>
              </div>
              <div>
                <p>{ui('payback')}</p>
                <strong data-testid="roi-payback">{payback}</strong>
              </div>
            </header>
            <div className={s.breakdown}>
              <div className={s.period} role="group" aria-label={ui('period')}>
                {(['annual', 'monthly'] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    disabled={!ready}
                    data-testid={`roi-${key}`}
                    onClick={() => setPeriod(key)}
                    aria-pressed={period === key}
                  >
                    {ui(key)}
                  </button>
                ))}
              </div>
              <dl>
                {lines.map(({ key, value, label }) => (
                  <div key={key} data-loss={value < 0}>
                    <dt>{label}</dt>
                    <dd data-testid={`roi-line-${key}`}>
                      {valid ? money(value === 0 ? 0 : value / divisor) : '–'}
                    </dd>
                    <dd aria-hidden="true" className={s.meter}>
                      {valid && <span style={{ width: `${(Math.abs(value) / peak) * 100}%` }} />}
                    </dd>
                  </div>
                ))}
              </dl>
              <p
                className={s.verdict}
                data-verdict={valid ? result.verdict : 'empty'}
                data-testid="roi-verdict"
              >
                {error ? (
                  <span id="roi-error" data-testid="roi-error" role="alert">
                    {error}
                  </span>
                ) : (
                  t(`verdict.${result.verdict}`)
                )}
              </p>
            </div>
          </div>
          <div className={s.invested}>
            <span>{t('totalInvestment')}</span>
            <strong>{valid ? money(result.investment) : '–'}</strong>
          </div>
        </aside>
      </div>
      <a href="#roi-inputs" className={s.toInputs}>
        <ArrowUp size={16} aria-hidden="true" />
        {ui('edit')}
      </a>

      <p className={s.assumptions}>{ui('scope')}</p>
      <details className={s.explain}>
        <summary>
          <Info size={18} aria-hidden="true" />
          {t('explain.toggle')}
          <ChevronDown size={20} aria-hidden="true" />
        </summary>
        <div>
          <section>
            <h3>{t('explain.paymentTypesTitle')}</h3>
            {(['entryFee', 'royalty', 'adFund'] as const).map((key) => (
              <p key={key}>
                <strong>{t(`explain.${key}Title`)}</strong> {t(`explain.${key}Desc`)}
              </p>
            ))}
          </section>
          <section>
            <h3>{t('explain.franchiseTypesTitle')}</h3>
            {(['singleUnit', 'area', 'master', 'sub'] as const).map((key) => (
              <p key={key}>
                <strong>{t(`explain.${key}`)}</strong> {t(`explain.${key}Desc`)}
              </p>
            ))}
            <p>
              <strong>{t('explain.warning')}</strong>
            </p>
            <p>{t('explain.tip')}</p>
          </section>
        </div>
      </details>
      {valid && (
        <section className={s.consult}>
          <div>
            <h2>{t('cta.title')}</h2>
            <p>{t('cta.body')}</p>
          </div>
          <a
            className={s.primary}
            href={whatsappHref(t('cta.wa', { roi, payback, investment: money(result.investment) }))}
            target="_blank"
            rel={WHATSAPP_LINK_REL}
          >
            <MessageCircle size={17} aria-hidden="true" />
            {t('cta.button')}
          </a>
        </section>
      )}
    </>
  );
}
