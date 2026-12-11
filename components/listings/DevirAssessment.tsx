'use client';

import { keepDialogFocus } from '@/lib/ui/dialog-focus';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShieldCheck, X } from 'lucide-react';
import { getToolkitInsight } from '@/app/actions/toolkit-insight';
import { assessDevir, DEViR_CHECKS, DEViR_COSTS, type DevirCheck, type DevirCosts, type EvidenceStatus } from '@/lib/devir/assessment';

const subscribeReady = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

const initialChecks = Object.fromEntries(DEViR_CHECKS.map(key => [key, 'unknown'])) as Record<DevirCheck, EvidenceStatus>;
const initialCosts: DevirCosts = { price: '', repair: '', deposit: '', capital: '', newOpening: '' };

export default function DevirAssessment() {
  const t = useTranslations('devirAssessment');
  const w = useTranslations('devirWizard');
  const locale = useLocale();
  const ready = useSyncExternalStore(subscribeReady, clientReady, serverReady);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [checks, setChecks] = useState(initialChecks);
  const [costs, setCosts] = useState(initialCosts);
  const [insight, setInsight] = useState('');
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  const version = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const result = assessDevir(checks, costs);
  const href = (path: string) => locale === 'az' ? path : `/${locale}${path}`;
  const invalidate = () => { version.current += 1; setInsight(''); setError(false); };

  useEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = opener.current;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    heading.current?.focus({ preventScroll: true });
    content.current?.scrollTo({ top: 0 });
  }, [open, step]);

  const requestInsight = async () => {
    if (busy) return;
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
  const buttonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 disabled:opacity-50';
  const stepKey = (['checks', 'costs', 'result'] as const)[step];
  return (
    <section id="devir-assessment" data-testid="devir-assessment" className="mx-auto my-5 w-full max-w-[1200px] px-4 text-slate-900">
      <div className="flex flex-col gap-4 rounded-[24px] border border-[#E4DCCD] bg-[#FBF8F3] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#E4DCCD] bg-white text-slate-800"><ShieldCheck size={21} aria-hidden="true" /></span>
          <div className="min-w-0"><h2 className="text-lg font-bold tracking-tight text-slate-900">{w('title')}</h2><p className="mt-1 text-sm leading-6 text-slate-700">{w('intro')}</p></div>
        </div>
        <button ref={opener} type="button" disabled={!ready} data-testid="devir-open" onClick={() => setOpen(true)} aria-haspopup="dialog" className={`${buttonClass} shrink-0 border-[#BE2F47] bg-[#FFF1F3]`}>{w('open')}<ArrowRight size={16} aria-hidden="true" /></button>
      </div>
      <dialog onKeyDown={keepDialogFocus} ref={dialog} aria-labelledby="devir-wizard-heading" aria-describedby="devir-wizard-note" data-testid="devir-wizard" onCancel={event => { event.preventDefault(); setOpen(false); }} className="fixed inset-0 m-0 h-[100dvh] max-h-[100dvh] w-full max-w-none flex-col overflow-hidden border-0 bg-[#FBF8F3] p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/40 open:flex sm:inset-0 sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:w-[min(640px,calc(100vw-48px))] sm:rounded-[28px]">
        <header className="shrink-0 border-b border-[#E4DCCD] px-5 pb-4 pt-[max(20px,env(safe-area-inset-top))] sm:px-7">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-600">{w('progress', { current: step + 1, total: 3 })}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label={w('close')} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900"><X size={20} aria-hidden="true" /></button>
          </div>
          <div className="mt-2 flex gap-2" aria-hidden="true">{[0, 1, 2].map(index => <span key={index} className={`h-1 flex-1 rounded-full ${index <= step ? 'bg-[#BE2F47]' : 'bg-[#E4DCCD]'}`} />)}</div>
          <h2 id="devir-wizard-heading" ref={heading} tabIndex={-1} className="mt-4 text-2xl font-black tracking-tight text-slate-900 outline-none">{w(`steps.${stepKey}`)}</h2>
          <p id="devir-wizard-note" className="mt-2 text-sm leading-6 text-slate-700">{w(`help.${stepKey}`)}</p>
        </header>
        <div ref={content} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
          {step === 0 && <div className="divide-y divide-[#E4DCCD]" data-testid="devir-step-checks">
            {DEViR_CHECKS.map(key => <div key={key} className="py-3 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor={`devir-${key}`} className="min-w-0 text-sm font-bold text-slate-900">{t(`checks.${key}.title`)}</label>
                <select id={`devir-${key}`} value={checks[key]} onChange={event => { invalidate(); setChecks(previous => ({ ...previous, [key]: event.target.value as EvidenceStatus })); }} className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 sm:w-[210px]">
                  {(['unknown', 'verified', 'problem'] as const).map(status => <option key={status} value={status}>{t(`statuses.${status}`)}</option>)}
                </select>
              </div>
              <details className="mt-1"><summary className="inline-flex min-h-8 cursor-pointer items-center text-xs font-semibold text-slate-700 underline underline-offset-2">{w('evidence')}</summary><p className="pb-2 text-sm leading-6 text-slate-700">{t(`checks.${key}.help`)}</p></details>
            </div>)}
          </div>}
          {step === 1 && <div className="grid min-w-0 gap-4 sm:grid-cols-2" data-testid="devir-step-costs">
            {DEViR_COSTS.map(key => <label key={key} className="min-w-0 text-sm font-semibold text-slate-900">{t(`costs.${key}`)}<input data-testid={`devir-cost-${key}`} type="number" min="0" max="1000000000000" step="0.01" inputMode="decimal" value={costs[key]} onChange={event => { invalidate(); setCosts(previous => ({ ...previous, [key]: event.target.value })); }} className="mt-2 block min-h-12 w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 text-slate-900" /></label>)}
            <p className="text-xs leading-5 text-slate-700 sm:col-span-2">{t('costHelp')}</p>
          </div>}
          {step === 2 && <div data-testid="devir-step-result">
            <div aria-live="polite" data-testid="devir-result" className="rounded-2xl border border-[#E4DCCD] bg-white p-5 text-slate-900">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-600">{w('steps.result')}</p>
              <h3 className="text-lg font-bold leading-6">{t(`verdicts.${result.verdict}`)}</h3>
              <p className="mt-2 text-sm text-slate-700">{t('counts', { problems: result.problems.length, unknown: result.unknown.length })}</p>
              {result.total === null ? <p className="mt-4 text-sm text-slate-800">{t('incomplete')}</p> : <div className="mt-4 space-y-2 border-t border-[#E4DCCD] pt-4"><p className="font-semibold">{t('total', { value: result.total.toFixed(2) })}</p><p className="text-sm">{t('difference', { value: (result.difference ?? 0).toFixed(2) })}</p></div>}
            </div>
            {DEViR_CHECKS.some(key => checks[key] !== 'verified') && <details className="mt-4 rounded-xl border border-[#E4DCCD] bg-white p-4"><summary className="cursor-pointer text-sm font-semibold text-slate-900">{w('priorities')}</summary><ul className="mt-3 space-y-3">{DEViR_CHECKS.filter(key => checks[key] !== 'verified').map(key => <li key={key} className="text-sm leading-6 text-slate-700">{t(`checks.${key}.help`)}</li>)}</ul></details>}
            <p className="mt-4 text-xs leading-5 text-slate-700">{w('honesty')}</p>
            <button type="button" disabled={busy} onClick={() => void requestInsight()} className={`${buttonClass} mt-4 w-full`}>{t(busy ? 'aiBusy' : 'aiButton')}</button>
            {error && <p role="alert" className="mt-3 text-sm leading-6 text-slate-800">{t('aiError')}</p>}
            {insight && <p className="mt-4 whitespace-pre-wrap rounded-xl border border-[#E4DCCD] bg-white p-4 text-sm leading-6 text-slate-900">{insight}</p>}
            <nav aria-label={t('nextSteps')} className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-sm font-semibold text-slate-900">
              <Link href={href('/toolkit/basabas')} className="underline">{t('budgetLink')}</Link>
              <Link href={href('/blog/sifirdan-yoxsa-isleyen-franchise-devri')} className="underline">{t('blogLink')}</Link>
              <Link href={href('/elaqe')} className="underline">{t('expertLink')}</Link>
            </nav>
          </div>}
        </div>
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-[#E4DCCD] bg-white px-5 pb-[max(16px,env(safe-area-inset-bottom))] pt-4 sm:px-7">
          <button type="button" onClick={() => step === 0 ? setOpen(false) : setStep(previous => previous - 1)} className={buttonClass}>{step > 0 && <ArrowLeft size={16} aria-hidden="true" />}{w(step === 0 ? 'close' : 'back')}</button>
          <button type="button" onClick={() => step === 2 ? setOpen(false) : setStep(previous => previous + 1)} className={`${buttonClass} border-[#BE2F47] bg-[#FFF1F3]`}>{w(step === 2 ? 'done' : step === 1 ? 'result' : 'next')}{step < 2 && <ArrowRight size={16} aria-hidden="true" />}</button>
        </footer>
      </dialog>
    </section>
  );
}
