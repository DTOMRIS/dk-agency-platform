'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ClipboardList,
  Search,
  Store,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { openContact } from '@/lib/contact/message-form';
import { FRANCHBOOK_OUTLINE } from '@/lib/data/franchbookOutline';
import { BUYER_QUESTION_COUNT } from '@/lib/data/franchiseBuyer';
import { QUESTION_COUNT, QUESTION_SCORES, getWeakestIndex } from '@/lib/data/franchiseReadiness';
import FranchiseEconomicsPreview from './FranchiseEconomicsPreview';
import s from './franchiseSaas.module.css';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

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
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  return (
    <button type="button" className={className} disabled={!ready} onClick={() => openContact(href)}>
      {children}
    </button>
  );
}

// A complete illustrative self-assessment, never a customer score or an AI response.
// Question 6 is documentation in franchiseReadiness. Keep the wording and ranking in sync with the quiz.
const exampleAnswers = Array.from({ length: QUESTION_COUNT }, (_, i) => (i === 5 ? 0 : 2));
const weakest = getWeakestIndex(exampleAnswers.map((answer) => QUESTION_SCORES[answer]));

function ReadinessExample() {
  const t = useTranslations('franchiseSaas');
  const quiz = useTranslations('franchiseReadiness');
  return (
    <figure className={s.example}>
      <div className={s.kitchen}>
        <Image
          src="/images/blog-21.png"
          alt={t('hero.illustration')}
          fill
          sizes="(max-width: 800px) 100vw, (max-width: 1280px) 54vw, 680px"
          priority
        />
      </div>
      <figcaption className={s.report} data-testid="franchise-sample-result">
        <p className={s.sampleLabel}>
          <ClipboardList size={16} aria-hidden="true" />
          {t('sample')}
        </p>
        <div className={s.finding}>
          <div>
            <p>{t('hero.weakest')}</p>
            <strong>{quiz(`questions.${weakest}.cat`)}</strong>
            <q>{quiz(`questions.${weakest}.options.${exampleAnswers[weakest]}`)}</q>
          </div>
          <div>
            <p>{t('hero.tip')}</p>
            <span>{t('hero.advice')}</span>
            <a href="#franchise-manual">
              {t('hero.seeManual')} <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

function ManualExample() {
  const t = useTranslations('franchiseSaas.manual');
  const book = useTranslations('franchise.franchbook');
  const section = FRANCHBOOK_OUTLINE.findIndex((item) => item.key === 'quality_control') + 1;
  return (
    <article className={s.sheet} data-testid="franchise-manual">
      <header>
        <BookOpen size={20} aria-hidden="true" />
        {t('example')}
        <span>
          {section} / {FRANCHBOOK_OUTLINE.length}
        </span>
      </header>
      <h3>{book('sections.quality_control')}</h3>
      <dl>
        {(['purpose', 'procedure', 'controls', 'template'] as const).map((key) => (
          <div key={key}>
            <dt>{book(`result.${key}`)}</dt>
            <dd>{t(key)}</dd>
          </div>
        ))}
      </dl>
    </article>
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
      <section className={s.hero} aria-labelledby="franchise-title">
        <div className={s.wrap}>
          <nav className={s.localNav} aria-label={t('eyebrow')}>
            <Link href={href('/')}>
              <ArrowLeft size={15} aria-hidden="true" />
              {t('nav.home')}
            </Link>
            <a href="#franchise-tools">
              {t('nav.tools')}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
          </nav>
          <div className={s.heroGrid}>
            <div className={s.copy}>
              <h1 id="franchise-title">
                {t('hero.title')} <span>{t('hero.accent')}</span>
              </h1>
              <p>{t('hero.description', { count: QUESTION_COUNT })}</p>
              <div className={s.actions}>
                <Link className={s.primary} href={startHref} data-testid="franchise-start">
                  {t('hero.primary')}
                  <ArrowRight size={19} aria-hidden="true" />
                </Link>
                <ContactAction href={contactHref} className={s.secondary}>
                  {t('hero.secondary')}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </ContactAction>
              </div>
            </div>
            <ReadinessExample />
          </div>
        </div>
      </section>
      <section className={s.routes} id="franchise-tools" aria-label={t('nav.tools')}>
        <div className={s.wrap}>
          <div>
            <Search size={23} aria-hidden="true" />
            <div>
              <h2>{t('paths.buy')}</h2>
              <div className={s.quickLinks}>
                <Link href={href('/franchise/radar')}>
                  {t('paths.radar')}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <Link href={href('/franchise/alici-cheklisti')}>
                  {t('paths.checklist', { count: BUYER_QUESTION_COUNT })}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <a href="#franchise-economics">
                  {t('paths.roi')}
                  <ArrowDown aria-hidden="true" size={15} />
                </a>
              </div>
            </div>
          </div>
          <div>
            <Store size={23} aria-hidden="true" />
            <div>
              <h2>{t('paths.operate')}</h2>
              <div className={s.quickLinks}>
                <Link href={href('/toolkit/food-cost')}>
                  {t('paths.cost')}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <Link href={href('/toolkit/pnl')}>
                  {t('paths.pnl')}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <Link href={href('/toolkit/personel-planlayici')}>
                  {t('paths.staff')}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
                <Link href={href('/toolkit')}>
                  {t('paths.all')}
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FranchiseEconomicsPreview href={href('/franchise/roi-kalkulyatoru')} />
      <section className={s.manual} aria-labelledby="manual-title" id="franchise-manual">
        <div className={s.wrap}>
          <div>
            <p className={s.kicker}>{t('manual.eyebrow')}</p>
            <h2 id="manual-title">{t('manual.title')}</h2>
            <p className={s.body}>{t('manual.body', { count: FRANCHBOOK_OUTLINE.length })}</p>
            <p className={s.plan}>{t('manual.access')}</p>
            <Link href={href('/franchise/francbuk-generatoru')} className={s.primary}>
              {t('manual.action')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <ManualExample />
        </div>
      </section>
      <section className={s.support} aria-labelledby="support-title">
        <div className={s.wrap}>
          <h2 id="support-title">{t('operations.title')}</h2>
          <div>
            <p>{t('operations.chat')}</p>
            <Link className={s.secondary} href={href('/kazan-ai')}>
              {t('operations.kazan')}
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <p>{t('operations.note')}</p>
            <ContactAction href={demoHref} className={s.secondary}>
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
                <ChevronDown size={18} aria-hidden="true" />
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
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
