'use client';

/**
 * TASK-0575: subscriber capture inside every news and blog article (owner 2026-12-06: «istiyoruz abone
 * olsunlar … telegram sayfamız var, 5 kişi var»). Until now the only sign-up form sat in the footer and the
 * Telegram channel was a bare «t.me/dkagenc» link in the sidebar: 1 e-mail subscriber, ~5 channel members.
 * Two ways in, side by side: the Telegram channel (every approved news item is posted there) and the weekly
 * e-mail bulletin (POST /api/newsletter/subscribe, same endpoint as the footer).
 */

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Send } from 'lucide-react';
import { TELEGRAM_URL } from '@/lib/contact-channels';

type Source = 'news_newsletter' | 'blog_newsletter';

export default function SubscribeBox({ source }: { source: Source }) {
  const t = useTranslations('subscribeBox');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), source }),
      });
      setStatus(res.ok ? 'success' : 'error');
      if (res.ok) setEmail('');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section
      data-testid="subscribe-box"
      aria-labelledby={`subscribe-title-${source}`}
      className="my-10 rounded-[22px] border border-[#E4DCCD] bg-[#FBF8F3] p-6 sm:p-7"
    >
      <p className="text-[11.5px] font-black uppercase tracking-[0.14em] text-[#BE2F47]">{t('eyebrow')}</p>
      <h2 id={`subscribe-title-${source}`} className="mt-2 text-[21px] font-black leading-tight tracking-[-0.02em] text-[#0F172A]">
        {t('title')}
      </h2>
      <p className="mt-2 max-w-2xl text-[15px] leading-7 text-slate-700">{t('body')}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="subscribe-telegram"
          className="flex items-center gap-3 rounded-2xl bg-[#229ED9] px-5 py-4 text-white transition hover:bg-[#1c8cc2]"
        >
          <Send size={20} aria-hidden="true" />
          <span className="min-w-0">
            <b className="block text-[15px] font-black">{t('tgCta')}</b>
            <span className="block text-[13px] text-white/90">{t('tgHint')}</span>
          </span>
        </a>

        <form onSubmit={submit} className="rounded-2xl border border-[#E4DCCD] bg-white p-3" data-testid="subscribe-email-form">
          <label htmlFor={`subscribe-email-${source}`} className="block px-1 text-[13px] font-bold text-slate-900">
            {t('emailLabel')}
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id={`subscribe-email-${source}`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="min-w-0 flex-1 rounded-xl border border-[#E4DCCD] px-3 py-2 text-[14px] text-slate-900 placeholder:text-slate-500 focus:border-[#BE2F47] focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="rounded-xl bg-[#BE2F47] px-4 py-2 text-[14px] font-bold text-white transition hover:bg-[#a5283d] disabled:opacity-60"
            >
              {status === 'loading' ? '…' : t('emailSubmit')}
            </button>
          </div>
          {status === 'success' && <p role="status" className="mt-2 px-1 text-[13px] font-semibold text-emerald-700">{t('success')}</p>}
          {status === 'error' && <p role="alert" className="mt-2 px-1 text-[13px] font-semibold text-rose-700">{t('error')}</p>}
        </form>
      </div>
    </section>
  );
}
