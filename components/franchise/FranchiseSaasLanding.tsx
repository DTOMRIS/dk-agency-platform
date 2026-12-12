'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCheck,
  ChevronDown,
  ClipboardCheck,
  Layers3,
  PieChart,
  Radar,
  ShieldCheck,
  Sparkles,
  Store,
  Workflow,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import s from './franchiseSaas.module.css';
import { openContact } from '@/lib/contact/message-form';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

// Contact is a site form action. Keep it inert until event handling is hydrated.
function ContactAction({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  return <button type="button" className={className} disabled={!ready} onClick={() => openContact(href)}>{children}</button>;
}


const modules = [
  { key: 'readiness', icon: ClipboardCheck, href: '/franchise/hazirliq-testi' },
  { key: 'roi', icon: PieChart, href: '/franchise/roi-kalkulyatoru' },
  { key: 'buyer', icon: ShieldCheck, href: '/franchise/alici-cheklisti' },
  { key: 'franchbook', icon: BookOpen, href: '/franchise/francbuk-generatoru' },
] as const;
const workflows = [modules[0], modules[1], modules[3]] as const;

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
  const [active, setActive] = useState(0);
  const lang = normalizeLocale(locale);
  const href = (path: string) => withLocale(lang, path);
  const workflow = workflows[active];
  const ActiveIcon = workflow.icon;

  return (
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="franchise-title">
        <div className={s.wrap}>
          <nav className={s.localNav} aria-label={t('eyebrow')}>
            <Link href={href('/')}>
              <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" />
              {t('nav.home')}
            </Link>
            <span>
              <Layers3 size={17} aria-hidden="true" />
              {t('eyebrow')}
            </span>
            <a href="#franchise-tools">
              {t('nav.tools')}
              <ArrowDown size={13} aria-hidden="true" />
            </a>
          </nav>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>
                <span />
                {t('hero.kicker')}
              </p>
              <h1 id="franchise-title">
                {t('hero.title')} <span>{t('hero.accent')}</span>
              </h1>
              <p className={s.lead}>{t('hero.description')}</p>
              <div className={s.actions}>
                <Link className={s.primary} href={href('/franchise/hazirliq-testi')}>
                  {t('hero.primary')}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
                <ContactAction className={s.secondary} href={contactHref}>
                  {t('hero.secondary')}
                  <ArrowRight size={18} aria-hidden="true" />
                </ContactAction>
              </div>
              <p className={s.heroNote}>
                <ShieldCheck size={16} aria-hidden="true" />
                {t('hero.note')}
              </p>
            </div>
            <div className={s.productFrame}>
              <div className={s.productTop}>
                <span className={s.productMark}>
                  DK
                  <span />
                </span>
                <span>{t('preview.label')}</span>
                <span className={s.windowDots} aria-hidden="true">
                  •••
                </span>
              </div>
              <div className={s.productBody}>
                <div className={s.productHeading}>
                  <span className={s.kicker}>{t('preview.status')}</span>
                  <Workflow size={22} aria-hidden="true" />
                </div>
                <h2>{t('preview.title')}</h2>
                <ol className={s.workflowList}>
                  {[0, 1, 2].map((i) => (
                    <li key={i}>
                      <span className={s.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
                      <div>
                        <strong>{t(`preview.steps.${i}`)}</strong>
                        <p>{t(`preview.outputs.${i}`)}</p>
                      </div>
                      <CheckCheck size={17} aria-hidden="true" />
                    </li>
                  ))}
                </ol>
                <div className={s.productFoot}>
                  <Sparkles size={17} aria-hidden="true" />
                  <span>{t('preview.footer')}</span>
                </div>
              </div>
              <div className={s.floatingNote}>
                <span>
                  <Check size={15} aria-hidden="true" />
                </span>
                {t('preview.floating')}
              </div>
            </div>
          </div>
          <div className={s.heroRail}>
            {[0, 1, 2].map((i) => (
              <span key={i}>
                <Check size={15} aria-hidden="true" />
                {t(`hero.proofs.${i}`)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`} aria-labelledby="franchise-paths-title">
        <div className={s.sectionHead}>
          <p className={s.kicker}>{t('intro.eyebrow')}</p>
          <h2 id="franchise-paths-title">{t('intro.title')}</h2>
          <p>{t('intro.description')}</p>
        </div>
        <div className={s.paths}>
          {[
            { key: 'grow', icon: Store, url: '/franchise/hazirliq-testi' },
            { key: 'buy', icon: Radar, url: '/franchise/radar' },
            { key: 'operate', icon: Layers3, url: '/toolkit' },
          ].map((path, i) => {
            const Icon = path.icon;
            return (
              <Link className={s.path} href={href(path.url)} key={path.key}>
                <div className={s.pathTop}>
                  <Icon size={24} aria-hidden="true" />
                  <span>0{i + 1}</span>
                </div>
                <p className={s.pathLabel}>{t(`paths.${path.key}.label`)}</p>
                <h3>{t(`paths.${path.key}.title`)}</h3>
                <p>{t(`paths.${path.key}.description`)}</p>
                <span className={s.pathCta}>
                  {t(`paths.${path.key}.cta`)}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section
        className={s.modulesSection}
        id="franchise-tools"
        aria-labelledby="franchise-modules-title"
      >
        <div className={`${s.wrap} ${s.modulesLayout}`}>
          <div className={s.moduleIntro}>
            <p className={s.kicker}>{t('modules.eyebrow')}</p>
            <h2 id="franchise-modules-title">{t('modules.title')}</h2>
            <p>{t('modules.description')}</p>
            <ContactAction className={s.inlineLink} href={contactHref}>
              {t('hero.secondary')}
              <ArrowUpRight size={18} aria-hidden="true" />
            </ContactAction>
            <div className={s.moduleMotif} aria-hidden="true">
              <Layers3 size={46} />
              <span />
              <Workflow size={46} />
            </div>
          </div>
          <div className={s.moduleGrid}>
            {modules.map((module) => {
              const Icon = module.icon;
              return (
                <article className={s.moduleCard} key={module.key}>
                  <div className={s.moduleCardHead}>
                    <Icon size={26} aria-hidden="true" />
                    <span>{t(`modules.items.${module.key}.access`)}</span>
                  </div>
                  <h3>{t(`modules.items.${module.key}.title`)}</h3>
                  <p>{t(`modules.items.${module.key}.description`)}</p>
                  <ul>
                    {[1, 2].map((i) => (
                      <li key={i}>
                        <Check size={16} aria-hidden="true" />
                        {t(`modules.items.${module.key}.point${i}`)}
                      </li>
                    ))}
                  </ul>
                  <p className={s.moduleOutput}>{t(`modules.items.${module.key}.output`)}</p>
                  <Link className={s.inlineLink} href={href(module.href)}>
                    {t('modules.open')}
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.operations}`} aria-labelledby="franchise-operations-title">
        <div>
          <p className={s.kicker}>{t('operations.eyebrow')}</p>
          <h2 id="franchise-operations-title">{t('operations.title')}</h2>
          <p className={s.operationsDescription}>{t('operations.description')}</p>
          <ContactAction className={s.primary} href={demoHref}>
            {t('operations.demo')}
            <ArrowUpRight size={18} aria-hidden="true" />
          </ContactAction>
          <p className={s.operationsNote}>{t('operations.note')}</p>
        </div>
        <div className={s.operationsLinks}>
          {[
            { key: 'foodCost', url: '/toolkit/food-cost', icon: PieChart },
            { key: 'pnl', url: '/toolkit/pnl', icon: Layers3 },
            { key: 'staff', url: '/toolkit/personel-planlayici', icon: Store },
            { key: 'kazan', url: '/kazan-ai', icon: Sparkles },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.key} href={href(item.url)}>
                <Icon size={21} aria-hidden="true" />
                <span>{t(`operations.${item.key}`)}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className={s.aiSection} aria-labelledby="franchise-ai-title">
        <div className={s.wrap}>
          <div className={s.aiHeader}>
            <div>
              <p className={s.kicker}>
                <Sparkles size={16} aria-hidden="true" />
                {t('ai.eyebrow')}
              </p>
              <h2 id="franchise-ai-title">{t('ai.title')}</h2>
            </div>
            <p>{t('ai.description')}</p>
          </div>
          <div className={s.aiWorkbench}>
            <div className={s.aiTabs} aria-label={t('ai.eyebrow')}>
              {workflows.map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    type="button"
                    key={item.key}
                    aria-pressed={active === i}
                    aria-controls="franchise-workflow-preview"
                    className={active === i ? s.activeTab : undefined}
                    onClick={() => setActive(i)}
                  >
                    <Icon size={18} aria-hidden="true" />
                    {t(`ai.items.${item.key}.tab`)}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className={s.aiPreview} id="franchise-workflow-preview" aria-live="polite">
              <div className={s.aiPreviewHead}>
                <ActiveIcon size={23} aria-hidden="true" />
                <span>{t(`ai.items.${workflow.key}.tab`)}</span>
                <small>{t('ai.sampleLabel')}</small>
              </div>
              <div className={s.aiPreviewGrid}>
                <div>
                  <p className={s.previewLabel}>{t('ai.inputLabel')}</p>
                  <p className={s.inputBubble}>{t(`ai.items.${workflow.key}.input`)}</p>
                  <p className={s.previewLabel}>{t('ai.nextLabel')}</p>
                  <p className={s.nextAction}>
                    <ArrowRight size={16} aria-hidden="true" />
                    {t(`ai.items.${workflow.key}.next`)}
                  </p>
                </div>
                <div className={s.outputPanel}>
                  <span>
                    <Sparkles size={17} aria-hidden="true" />
                    {t('ai.outputLabel')}
                  </span>
                  <p>{t(`ai.items.${workflow.key}.output`)}</p>
                  <Link className={s.primary} href={href(workflow.href)}>
                    {t('ai.open')}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`} aria-labelledby="franchise-process-title">
        <div className={s.sectionHead}>
          <p className={s.kicker}>{t('process.eyebrow')}</p>
          <h2 id="franchise-process-title">{t('process.title')}</h2>
          <p>{t('process.description')}</p>
        </div>
        <ol className={s.process}>
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <span>0{i + 1}</span>
              <h3>{t(`process.steps.${i}.title`)}</h3>
              <p>{t(`process.steps.${i}.description`)}</p>
            </li>
          ))}
        </ol>
      </section>
      {resources}
      <section className={`${s.wrap} ${s.faq}`} aria-labelledby="franchise-faq-title">
        <div>
          <p className={s.kicker}>{t('faq.eyebrow')}</p>
          <h2 id="franchise-faq-title">{t('faq.title')}</h2>
        </div>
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
      <section className={s.finalSection}>
        <div className={`${s.wrap} ${s.finalCta}`}>
          <div>
            <p className={s.kicker}>{t('cta.eyebrow')}</p>
            <h2>{t('cta.title')}</h2>
            <p>{t('cta.description')}</p>
          </div>
          <div className={s.actions}>
            <Link className={s.primary} href={href('/franchise/hazirliq-testi')}>
              {t('cta.primary')}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <ContactAction className={s.secondary} href={contactHref}>
              {t('cta.secondary')}
              <ArrowRight size={18} aria-hidden="true" />
            </ContactAction>
          </div>
        </div>
      </section>
    </div>
  );
}
