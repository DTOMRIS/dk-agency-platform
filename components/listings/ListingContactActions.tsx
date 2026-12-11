'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { MessageCircle, Phone, Send } from 'lucide-react';

export function listingContactPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const normalized = /^0\d{9}$/.test(digits) ? `994${digits.slice(1)}` : digits;
  return /^[1-9]\d{7,14}$/.test(normalized) ? normalized : null;
}

export default function ListingContactActions({ phone, trackingCode, title, formId, available = true }: {
  phone: string; trackingCode: string; title: string; formId: string; available?: boolean;
}) {
  const t = useTranslations('listingContact');
  const digits = listingContactPhone(phone);
  const [formVisible, setFormVisible] = useState(false);
  const [editing, setEditing] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  useEffect(() => {
    const form = document.getElementById(formId);
    if (!form) return;
    const observer = new IntersectionObserver(entries => setFormVisible(entries[0]?.isIntersecting ?? false));
    observer.observe(form);
    const updateFocus = () => setEditing(form.contains(document.activeElement));
    const onFocusOut = () => requestAnimationFrame(updateFocus);
    form.addEventListener('focusin', updateFocus);
    form.addEventListener('focusout', onFocusOut);
    const viewport = window.visualViewport;
    const updateViewport = () => setKeyboardOpen(Boolean(viewport && viewport.height < window.innerHeight * 0.75));
    viewport?.addEventListener('resize', updateViewport);
    updateViewport();
    return () => {
      observer.disconnect();
      form.removeEventListener('focusin', updateFocus);
      form.removeEventListener('focusout', onFocusOut);
      viewport?.removeEventListener('resize', updateViewport);
    };
  }, [formId, trackingCode]);
  const focusMessage = () => {
    const form = document.getElementById(formId);
    form?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const target = form?.querySelector<HTMLElement>('input[name="name"], [role="status"]');
    target?.focus({ preventScroll: true });
  };
  const whatsapp = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(t('whatsappOpener', { code: trackingCode, title }))}` : null;
  const controls = (mobile: boolean) => <>
    <button type="button" onClick={focusMessage} className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full border border-[#BE2F47] bg-[#FFF1F3] px-3 py-3 text-sm font-bold text-slate-900 ${mobile ? 'flex-1' : 'w-full'}`}><Send size={17} aria-hidden="true" />{t('messageAction')}</button>
    {digits && <a href={`tel:+${digits}`} className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-3 text-sm font-bold text-slate-900 ${mobile ? 'flex-1' : 'w-full'}`}><Phone size={17} aria-hidden="true" />{t('callAction')}</a>}
    {whatsapp && <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-3 text-sm font-bold text-slate-900 ${mobile ? 'flex-1' : 'w-full'}`}><MessageCircle size={17} aria-hidden="true" />{t('whatsappAction')}</a>}
  </>;
  if (!available) return <p role="status" data-testid="listing-contact-closed" className="rounded-2xl border border-[#E4DCCD] bg-white p-5 text-sm leading-relaxed text-slate-900">{t('closed')}</p>;
  return <>
    <section data-testid="listing-contact-card" className="rounded-[24px] border border-[#E4DCCD] bg-white p-5 text-slate-900 shadow-[0_12px_40px_-30px_rgba(15,23,42,0.3)] sm:p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-slate-600">{t('contactEyebrow')}</p>
      <h2 className="mt-2 text-xl font-black tracking-tight text-slate-900">{t('contactTitle')}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{t('channelHelp')}</p>
      <div className="mt-5 grid gap-2">{controls(false)}</div>
      <p className="mt-4 text-xs leading-relaxed text-slate-700">{t('externalNote')}</p>
    </section>
    {!formVisible && !editing && !keyboardOpen && <nav aria-label={t('contactTitle')} data-testid="listing-mobile-contact" className="fixed inset-x-0 bottom-[calc(72px+env(safe-area-inset-bottom,0px)+var(--dk-cookie-bar-h,0px))] z-50 mx-3 flex gap-2 rounded-[24px] border border-[#E4DCCD] bg-[#FBF8F3]/95 p-2 text-slate-900 shadow-lg backdrop-blur-md lg:hidden">{controls(true)}</nav>}
  </>;
}
