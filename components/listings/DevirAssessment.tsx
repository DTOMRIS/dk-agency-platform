'use client';

import { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { getToolkitInsight } from '@/app/actions/toolkit-insight';
import { assessDevir, DEViR_CHECKS, DEViR_COSTS, type DevirCheck, type DevirCosts, type EvidenceStatus } from '@/lib/devir/assessment';

const initialChecks = Object.fromEntries(DEViR_CHECKS.map(key => [key, 'unknown'])) as Record<DevirCheck, EvidenceStatus>;
const initialCosts: DevirCosts = { price: '', repair: '', deposit: '', capital: '', newOpening: '' };

export default function DevirAssessment() {
  const t = useTranslations('devirAssessment');
  const locale = useLocale();
  const [checks, setChecks] = useState(initialChecks);
  const [costs, setCosts] = useState(initialCosts);
  const [insight, setInsight] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const version = useRef(0);
  const result = assessDevir(checks, costs);
  const href = (path: string) => locale === 'az' ? path : `/${locale}${path}`;
  const invalidate = () => { version.current += 1; setInsight(''); setError(false); };
  const requestInsight = async () => {
    const requested = version.current;
    setBusy(true); setError(false); setInsight('');
    try {
      const response = await getToolkitInsight({
        toolId: 'devir-assessment', locale: locale as 'az' | 'ru' | 'en' | 'tr',
        result: { ...checks, verdict: result.verdict, takeoverCash: result.total ?? 'incomplete', newOpening: costs.newOpening || 'unknown', difference: result.difference ?? 'unknown', selfDeclared: 'yes' },
      });
      if (requested === version.current) {
        if (response.ok && response.insight) setInsight(response.insight);
        else setError(true);
      }
    } catch { if (requested === version.current) setError(true); }
    finally { setBusy(false); }
  };
  return (
    <section id="devir-assessment" data-testid="devir-assessment" className="mx-auto my-8 w-full max-w-[1200px] px-4 text-slate-900">
      <details className="rounded-3xl border border-[#E4DCCD] bg-[#FBF8F3] p-5 sm:p-8">
        <summary className="cursor-pointer text-xl font-bold text-slate-900">{t('title')}</summary>
        <p className="mt-4 text-sm leading-relaxed text-slate-700">{t('intro')}</p>
        <p className="mt-2 text-sm font-medium text-slate-800">{t('declaration')}</p>
        <div className="mt-6 grid min-w-0 gap-4 md:grid-cols-2">
          {DEViR_CHECKS.map(key => (
            <div key={key} className="min-w-0 rounded-2xl border border-[#E4DCCD] bg-white p-4">
              <label htmlFor={`devir-${key}`} className="block font-semibold text-slate-900">{t(`checks.${key}.title`)}</label>
              <p id={`devir-${key}-help`} className="mt-1 text-sm text-slate-700">{t(`checks.${key}.help`)}</p>
              <select id={`devir-${key}`} aria-describedby={`devir-${key}-help`} value={checks[key]} onChange={event => { invalidate(); setChecks(previous => ({ ...previous, [key]: event.target.value as EvidenceStatus })); }} className="mt-3 w-full min-w-0 rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900">
                {(['unknown', 'verified', 'problem'] as const).map(status => <option key={status} value={status}>{t(`statuses.${status}`)}</option>)}
              </select>
            </div>
          ))}
        </div>
        <h3 className="mt-7 text-lg font-bold text-slate-900">{t('costTitle')}</h3>
        <p className="mt-2 text-sm text-slate-700">{t('costHelp')}</p>
        <div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
          {DEViR_COSTS.map(key => <label key={key} className="min-w-0 text-sm font-medium text-slate-900">{t(`costs.${key}`)}<input data-testid={`devir-cost-${key}`} type="number" min="0" max="1000000000000" step="0.01" inputMode="decimal" value={costs[key]} onChange={event => { invalidate(); setCosts(previous => ({ ...previous, [key]: event.target.value })); }} className="mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white p-3 text-slate-900" /></label>)}
        </div>
        <div aria-live="polite" data-testid="devir-result" className="mt-6 rounded-2xl border border-[#E4DCCD] bg-white p-5 text-slate-900">
          <h3 className="font-bold">{t(`verdicts.${result.verdict}`)}</h3>
          <p className="mt-2 text-sm text-slate-700">{t('counts', { problems: result.problems.length, unknown: result.unknown.length })}</p>
          {result.total === null ? <p className="mt-3 text-sm">{t('incomplete')}</p> : <><p className="mt-3 font-semibold">{t('total', { value: result.total.toFixed(2) })}</p><p className="mt-1 text-sm">{t('difference', { value: (result.difference ?? 0).toFixed(2) })}</p><p className="mt-2 text-sm text-slate-700">{t('comparisonNote')}</p></>}
          {DEViR_CHECKS.filter(key => checks[key] !== 'verified').map(key => <p key={key} className="mt-2 text-sm text-slate-800">• {t(`checks.${key}.help`)}</p>)}
        </div>
        <button type="button" disabled={busy} onClick={() => void requestInsight()} className="mt-4 min-h-11 rounded-full border border-slate-400 bg-white px-5 py-3 text-sm font-bold text-slate-900 disabled:opacity-60">{t(busy ? 'aiBusy' : 'aiButton')}</button>
        {error && <p role="alert" className="mt-3 text-sm text-slate-800">{t('aiError')}</p>}
        {insight && <p className="mt-4 whitespace-pre-wrap rounded-xl bg-white p-4 text-sm leading-relaxed text-slate-900">{insight}</p>}
        <p className="mt-4 text-sm text-slate-700">{t('privacy')}</p>
        <nav aria-label={t('nextSteps')} className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-slate-900">
          <Link href={href('/toolkit/basabas')} className="underline">{t('budgetLink')}</Link>
          <Link href={href('/toolkit/aqta-checklist')} className="underline">{t('aqtaLink')}</Link>
          <Link href={href('/blog/sifirdan-yoxsa-isleyen-franchise-devri')} className="underline">{t('blogLink')}</Link>
          <Link href={href('/elaqe')} className="underline">{t('expertLink')}</Link>
        </nav>
      </details>
    </section>
  );
}
