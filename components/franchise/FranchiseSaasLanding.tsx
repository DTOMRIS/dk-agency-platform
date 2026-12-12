'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  CookingPot,
  MessagesSquare,
  Plus,
  Store,
  Waypoints,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { openContact } from '@/lib/contact/message-form';
import FranchiseProductTour from './FranchiseProductTour';
import { BUYER_QUESTION_COUNT } from '@/lib/data/franchiseBuyer';
import { QUESTION_COUNT } from '@/lib/data/franchiseReadiness';
import FranchiseEconomicsPreview from './FranchiseEconomicsPreview';
import { useFranchiseReady } from './useFranchiseReady';
import s from './franchiseSaas.module.css';

// Contact is a site form action. Keep it inert until event handling is hydrated.
function ContactAction({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const ready = useFranchiseReady();
  return (
    <button type="button" className={className} disabled={!ready} onClick={() => openContact(href)}>
      {children}
    </button>
  );
}

export default function FranchiseSaasLanding({
  locale,
  resources,
  contactHref,
  demoHref,
}: {
  locale: string;
  resources?: ReactNode;
  contactHref: string;
  demoHref: string;
}) {
  const t = useTranslations('franchiseSaas');
  const lang = normalizeLocale(locale);
  const href = (path: string) => withLocale(lang, path);
  const startHref = href('/franchise/hazirliq-testi?start=1');
  return (
    <div className={s.page}>
      <section
        className={s.hero}
        data-testid="franchise-studio-hero"
        aria-labelledby="franchise-title"
      >
        <div className={s.scene}>
          <Image
            src="/images/franchise/franchise-studio-service-v1.webp"
            data-testid="franchise-studio-photo"
            alt={t('hero.illustration')}
            fill
            sizes="(max-width: 950px) 1000px, 100vw"
            preload
          />
        </div>
        <div className={`${s.wrap} ${s.stage}`}>
          <div className={s.copy}>
            <div className={s.eyebrow}>
              <Link href={href('/')} aria-label={t('nav.home')} title={t('nav.home')}>
                <ArrowLeft size={18} aria-hidden="true" />
              </Link>
              {t('eyebrow')}
            </div>
            <h1 id="franchise-title">{t('hero.title')}</h1>
            <p>{t('hero.description', { count: QUESTION_COUNT })}</p>
            <div className={s.actions}>
              <Link className={s.primary} href={startHref} data-testid="franchise-start">
                {t('hero.primary')}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <ContactAction href={contactHref} className={s.consult}>
                {t('hero.secondary')}
                <ArrowUpRight size={17} aria-hidden="true" />
              </ContactAction>
            </div>
            <nav className={s.sceneFooter} aria-label={t('eyebrow')}>
              <a href="#franchise-tools">
                <ArrowDown size={16} aria-hidden="true" />
                {t('nav.tools')}
              </a>
              <span>{t('hero.caption')}</span>
            </nav>
          </div>
          <FranchiseEconomicsPreview href={href('/franchise/roi-kalkulyatoru')} />
        </div>
      </section>

      <section className={s.routes} id="franchise-tools" aria-label={t('nav.tools')}>
        <div className={s.wrap}>
          <div>
            <Waypoints size={23} aria-hidden="true" />
            <h2>{t('paths.grow')}</h2>
            <div>
              <a href="#franchise-assessment">{t('paths.test', { count: QUESTION_COUNT })}</a>
              <a href="#franchise-manual">
                {t('manual.eyebrow')}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div>
            <Compass size={23} aria-hidden="true" />
            <h2>{t('paths.buy')}</h2>
            <div>
              <Link href={href('/franchise/radar')}>{t('paths.radar')}</Link>
              <Link href={href('/franchise/alici-cheklisti')}>
                {t('paths.checklist', { count: BUYER_QUESTION_COUNT })}
              </Link>
              <a href="#franchise-economics">{t('paths.roi')}</a>
            </div>
          </div>
          <div>
            <Store size={23} aria-hidden="true" />
            <h2>{t('paths.operate')}</h2>
            <div>
              <a href="#franchise-food">{t('paths.cost')}</a>
              <Link href={href('/toolkit/pnl')}>{t('paths.pnl')}</Link>
              <Link href={href('/toolkit/personel-planlayici')}>{t('paths.staff')}</Link>
              <Link href={href('/toolkit')}>
                {t('paths.all')}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FranchiseProductTour />
      <section className={s.support} aria-labelledby="support-title">
        <div className={s.wrap}>
          <h2 id="support-title">{t('operations.title')}</h2>
          <div>
            <MessagesSquare size={26} aria-hidden="true" />
            <p>{t('operations.chat')}</p>
            <Link href={href('/kazan-ai')}>
              {t('operations.kazan')}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <CookingPot size={26} aria-hidden="true" />
            <p>{t('operations.note')}</p>
            <ContactAction href={demoHref} className={s.demo}>
              {t('operations.demo')}
              <ArrowUpRight size={17} aria-hidden="true" />
            </ContactAction>
          </div>
        </div>
      </section>
      {resources}
      <section className={`${s.wrap} ${s.faq}`} aria-labelledby="franchise-faq-title">
        <h2 id="franchise-faq-title">{t('faq.title')}</h2>
        <div>
          {[0, 1, 2, 3].map((i) => (
            <details key={i}>
              <summary>
                {t(`faq.items.${i}.question`)}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{t(`faq.items.${i}.answer`)}</p>
            </details>
          ))}
        </div>
      </section>
      <section className={s.closing}>
        <div className={s.wrap}>
          <h2>{t('cta.title', { count: QUESTION_COUNT })}</h2>
          <Link className={s.primary} href={startHref}>
            {t('hero.primary')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
