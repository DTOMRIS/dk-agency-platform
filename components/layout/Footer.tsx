'use client';

import { useState } from 'react';
import DkMark from '@/components/brand/DkMark';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import FloatingKazanWidget from '@/components/kazan-ai/FloatingKazanWidget';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { Facebook, Instagram, Linkedin, Send } from 'lucide-react';
import { FACEBOOK_URL, INSTAGRAM_URL, LINKEDIN_URL } from '@/lib/seo/structured-data';
import { TELEGRAM_URL } from '@/lib/contact-channels';

/** TASK-0576 (owner 2026-12-06): the real accounts, same list as structured data `sameAs`. */
const SOCIAL = [
  { name: 'Instagram', href: INSTAGRAM_URL, Icon: Instagram },
  { name: 'Telegram', href: TELEGRAM_URL, Icon: Send },
  { name: 'LinkedIn', href: LINKEDIN_URL, Icon: Linkedin },
  { name: 'Facebook', href: FACEBOOK_URL, Icon: Facebook },
] as const;

function FooterSocial({ label }: { label: string }) {
  return (
    <ul className="mt-5 flex gap-2" aria-label={label} data-testid="footer-social">
      {SOCIAL.map(({ name, href, Icon }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--dk-warm-border)] bg-white text-[var(--dk-ink)] transition-colors hover:border-[#BE2F47] hover:text-[#BE2F47]">
            <Icon size={16} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function FooterNewsletter() {
  const t = useTranslations('footer');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === 'loading') return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), source: 'homepage_newsletter' }),
      });
      if (res.ok) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <form onSubmit={handleSubmit} className="mt-5">
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t('newsletterPlaceholder')}
          aria-label={t('newsletterLabel')}
          autoComplete="email"
          required
          className="min-h-[44px] min-w-0 flex-1 rounded-lg border border-[var(--dk-warm-border)] bg-white px-3 py-2 text-base text-slate-900 outline-none focus:border-[var(--dk-gold)] sm:min-h-[36px] sm:text-xs"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="min-h-[44px] shrink-0 rounded-lg bg-dk-red-strong px-3 py-2 text-xs font-bold text-white sm:min-h-[36px] disabled:opacity-60"
        >
          {status === 'loading' ? '...' : t('newsletterSubmit')}
        </button>
      </div>
      {status === 'success' && <p role="status" className="mt-2 text-xs font-semibold text-emerald-700">{t('newsletterSuccess')}</p>}
      {status === 'error' && <p role="alert" className="mt-2 text-xs font-semibold text-rose-700">{t('newsletterError')}</p>}
    </form>
  );
}

export function Footer() {
  const t = useTranslations('footer');
  const pathname = usePathname();
  const locale = normalizeLocale(pathname.split('/')[1]);

  const columns = [
    { title: t('colTools'), links: [
      { label: t('toolPnl'), href: '/toolkit/pnl' },
      { label: t('toolFoodCost'), href: '/toolkit/food-cost' },
      { label: t('toolMenuMatrix'), href: '/toolkit/menu-matrix' },
      { label: t('toolBasabas'), href: '/toolkit/basabas' },
      { label: t('toolKazanAi'), href: '/kazan-ai' },
    ]},
    { title: t('colStart'), links: [
      { label: t('startChecklist'), href: '/toolkit/checklist' },
      { label: t('startInsaat'), href: '/toolkit/insaat-checklist' },
      { label: t('startAqta'), href: '/toolkit/aqta-checklist' },
      { label: t('startMenu'), href: '/toolkit/menu-matrix' },
    ]},
    { title: t('colResources'), links: [
      { label: t('resBlog'), href: '/blog' },
      { label: t('resNews'), href: '/haberler' },
      { label: t('resListings'), href: '/ilanlar' },
      { label: t('resToolkit'), href: '/toolkit' },
      { label: t('resBooks'), href: '/kitablar' },
    ]},
    { title: t('colCompany'), links: [
      { label: t('compAbout'), href: '/haqqimizda' },
      // TASK-0535 (owner 10.10: «footer-da Məsləhət işləmir», «tanıtım səhifəsi yox?»): the sales page /tanitim.
      { label: t('compConsulting'), href: '/tanitim' },
      { label: t('compContact'), href: '/elaqe' },
      { label: t('compSedd'), href: '/sedd-rozeti' },
    ]},
  ];

  const legalLinks = [
    { label: t('legalPrivacy'), href: '/privacy' },
    { label: t('legalTerms'), href: '/terms' },
    { label: t('legalCookies'), href: '/cookies' },
  ];

  return (
    <footer className="border-t border-[var(--dk-warm-border)] bg-[var(--dk-paper)] pb-28 pt-16 lg:pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <DkMark />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[var(--dk-ink)]">DK Agency</span>
                <span className="text-[10px] font-medium tracking-wider text-dk-gold-text">{t('brandTagline')}</span>
              </div>
            </div>
            <p className="max-w-[240px] text-sm leading-relaxed text-[var(--dk-ink-soft)]">{t('slogan')}</p>
            <FooterNewsletter />
            <FooterSocial label={t('socialLabel')} />
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[var(--dk-ink)]">{col.title}</h4>
              <ul className="space-y-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {/* /tanitim is a static HTML route (AZ only): no locale prefix, no prefetch. */}
                    <Link href={link.href === '/tanitim' ? '/tanitim' : withLocale(locale, link.href)} prefetch={link.href === '/tanitim' ? false : undefined}
                      className="block py-1 text-sm text-[var(--dk-ink-soft)] transition-colors hover:text-[var(--dk-gold)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[var(--dk-warm-border)] pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-[var(--dk-ink-soft)]">
              &copy; 2026 {t('companyName')} &middot; {t('voen')} &middot; {t('rights')}
            </p>
            <nav aria-label={t('legalNav')} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {legalLinks.map((link) => (
                <Link key={link.href} href={withLocale(locale, link.href)}
                  className="inline-flex min-h-[24px] items-center text-xs text-[var(--dk-ink-soft)] transition-colors hover:text-dk-gold-text">
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link href="https://dkagency.com.tr" target="_blank"
              className="inline-flex min-h-[24px] items-center text-xs font-semibold text-dk-gold-text transition-colors hover:text-[var(--dk-ink)]">
              {t('poweredBy')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function KazanAIBot() {
  return <FloatingKazanWidget />;
}

export default Footer;
