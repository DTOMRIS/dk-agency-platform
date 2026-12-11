'use client';

import { FormEvent, useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { type ListingTone } from '@/components/listings/listing-tones';

interface LeadFormProps {
  trackingCode: string;
  title: string;
  tone?: ListingTone;
  formId?: string;
}

export default function LeadForm({ trackingCode, title, formId }: LeadFormProps) {
  const t = useTranslations('listingContact');
  const locale = useLocale();
  const generatedId = useId();
  const id = formId ?? `listing-lead-${generatedId}`;
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState<'failed' | 'failedRate' | 'failedClosed' | 'failedService' | null>(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', website: '' });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting || success) return;
    if (form.name.trim().length < 2 || form.message.trim().length < 10 || !/^\+?[\d ()-]{8,30}$/.test(form.phone.trim()) || !/^\d{8,15}$/.test(form.phone.replace(/\D/g, ''))) { setFailed('failed'); return; }
    setSubmitting(true); setFailed(null);
    try {
      const response = await fetch(`/api/listings/${encodeURIComponent(trackingCode)}/leads`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, name: form.name.trim(), phone: form.phone.trim(), message: form.message.trim(), locale }),
      });
      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok || !payload || typeof payload !== 'object' || !('success' in payload) || payload.success !== true) { setFailed(response.status === 429 ? 'failedRate' : response.status === 404 ? 'failedClosed' : response.status === 400 ? 'failed' : 'failedService'); return; }
      setSuccess(true);
    } catch { setFailed('failedService'); }
    finally { setSubmitting(false); }
  };
  const input = 'mt-2 block w-full min-w-0 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-700 focus:ring-2 focus:ring-[#F4B8C3] disabled:opacity-60';
  return <section id={id} className="scroll-mt-24 rounded-[24px] border border-[#E4DCCD] bg-white p-5 text-slate-900 sm:p-6">
    <h3 className="text-xl font-black tracking-tight text-slate-900">{t('formTitle')}</h3>
    <p className="mt-2 text-sm leading-relaxed text-slate-700">{t('formHelp', { code: trackingCode })}</p>
    <p className="mt-2 break-words text-xs text-slate-600">{title}</p>
    {success ? <div role="status" tabIndex={-1} className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-slate-900"><CheckCircle2 className="mb-2 h-6 w-6" aria-hidden="true" /><p className="font-bold">{t('savedTitle')}</p><p className="mt-2 text-sm leading-relaxed">{t('savedBody')}</p></div> : <form onSubmit={handleSubmit} className="mt-5 space-y-4" data-testid="listing-lead-form">
      <fieldset disabled={submitting} className="min-w-0 space-y-4">
        <label htmlFor={`${id}-name`} className="block text-sm font-semibold text-slate-900">{t('nameLabel')}<input id={`${id}-name`} name="name" required minLength={2} maxLength={150} autoComplete="name" value={form.name} onChange={event => setForm(previous => ({ ...previous, name: event.target.value }))} className={input} /></label>
        <label htmlFor={`${id}-phone`} className="block text-sm font-semibold text-slate-900">{t('phoneLabel')}<input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" required minLength={8} maxLength={30} autoComplete="tel" placeholder="+994 50 123 45 67" value={form.phone} onChange={event => setForm(previous => ({ ...previous, phone: event.target.value }))} className={input} /></label>
        <label htmlFor={`${id}-email`} className="block text-sm font-semibold text-slate-900">{t('emailLabel')}<input id={`${id}-email`} name="email" type="email" maxLength={254} autoComplete="email" value={form.email} onChange={event => setForm(previous => ({ ...previous, email: event.target.value }))} className={input} /></label>
        <label htmlFor={`${id}-message`} className="block text-sm font-semibold text-slate-900">{t('messageLabel')}<textarea id={`${id}-message`} name="message" required minLength={10} maxLength={2000} rows={4} value={form.message} onChange={event => setForm(previous => ({ ...previous, message: event.target.value }))} className={input} /></label>
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={event => setForm(previous => ({ ...previous, website: event.target.value }))} />
        <p className="text-xs leading-relaxed text-slate-700">{t('consent')}</p>
        <button type="submit" disabled={submitting} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#BE2F47] bg-[#FFF1F3] px-5 py-3 text-sm font-bold text-slate-900 disabled:opacity-60">{submitting ? <Loader2 size={17} className="animate-spin" aria-hidden="true" /> : <Send size={17} aria-hidden="true" />}{t(submitting ? 'sending' : 'submit')}</button>
      </fieldset>
      {failed && <p role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-slate-900"><AlertCircle size={17} className="shrink-0" aria-hidden="true" />{t(failed)}</p>}
    </form>}
  </section>;
}
