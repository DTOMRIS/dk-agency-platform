'use client';

import Link from 'next/link';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { inter } from '@/components/home/v2/font';
import { Icon } from '@/components/home/v2/shared';
import { LiveStatus, TOOL_GROUP_CLASS } from '@/components/inner/InnerParts';
import { WHATSAPP_NUMBER, whatsappHref } from '@/lib/contact-channels';
import { openContact } from '@/lib/contact/message-form';
import {
  FEATURED_TOOL_SLUGS,
  TOOL_DIRECTORY,
  TOOL_GROUPS,
  getToolMeta,
  type ToolGroup,
} from '@/lib/toolkit/tool-directory';
import ProductStories from './ProductStories';
import { CostPreview, ExcelPreview } from './ToolkitPreviews';
import s from './toolkitDirectory.module.css';

type GroupKey = 'all' | ToolGroup;
const groups: GroupKey[] = ['all', ...TOOL_GROUPS];
const chips = ['food', 'wolt', 'aqta', 'shift'] as const;
const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export default function ToolkitDirectory() {
  const t = useTranslations('innerV2.toolkit');
  const tc = useTranslations('innerV2.common');
  const ts = useTranslations('toolkitStudio');
  const locale = normalizeLocale(useLocale());
  const [group, setGroup] = useState<GroupKey>('all');
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = document.activeElement;
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable);
      if (event.key === '/' && !typing && !event.metaKey && !event.altKey && !event.ctrlKey) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const tools = useMemo(
    () =>
      TOOL_DIRECTORY.map((tool) => ({
        ...tool,
        title: t(`tools.${tool.slug}.t`),
        desc: t(`tools.${tool.slug}.d`),
        result: t(`tools.${tool.slug}.r`),
        keywords: t(`tools.${tool.slug}.kw`),
      })),
    [t]
  );

  const q = query.trim().toLocaleLowerCase(locale);
  const list = tools.filter((tool) => {
    if (group !== 'all' && tool.group !== group) return false;
    if (!q) return true;
    return `${tool.title} ${tool.desc} ${tool.result} ${tool.keywords} ${tool.slug}`
      .toLocaleLowerCase(locale)
      .includes(q);
  });
  const groupCount = (key: GroupKey) =>
    key === 'all' ? tools.length : tools.filter((tool) => tool.group === key).length;
  const href = (slug: string) => withLocale(locale, `/toolkit/${slug}`);

  function focusGroup(event: ReactKeyboardEvent<HTMLButtonElement>, current: number) {
    const next =
      event.key === 'ArrowRight'
        ? (current + 1) % groups.length
        : event.key === 'ArrowLeft'
          ? (current + groups.length - 1) % groups.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? groups.length - 1
              : null;
    if (next === null) return;
    event.preventDefault();
    setGroup(groups[next]);
    document.getElementById(`toolkit-group-${groups[next]}`)?.focus();
  }

  return (
    <div className={`${s.page} ${inter.className}`}>
      <section
        className={`${s.wrap} ${s.hero}`}
        aria-labelledby="toolkit-title"
        data-searching={!!q}
      >
        <div className={s.copy}>
          <div className={s.eyebrow}>
            <Link
              href={withLocale(locale, '/')}
              data-back-button=""
              aria-label={tc('home')}
              title={tc('home')}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </Link>
            {t('eyebrow', { count: tools.length })}
          </div>
          <h1 id="toolkit-title">{ts('title')}</h1>
          <p>{ts('description')}</p>
          <div role="search" className={s.search}>
            <Search size={21} aria-hidden="true" />
            <input
              ref={searchRef}
              type="search"
              data-testid="toolkit-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchLabel')}
              aria-controls="toolkit-results"
              aria-keyshortcuts="/"
              autoComplete="off"
              disabled={!ready}
            />
            {query ? (
              <button
                type="button"
                aria-label={tc('reset.clear')}
                onClick={() => {
                  setQuery('');
                  searchRef.current?.focus();
                }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </div>
          <div className={s.chips} role="group" aria-label={t('chipsLabel')}>
            {chips.map((chip) => {
              const value = t(`chips.${chip}.q`);
              return (
                <button
                  key={chip}
                  type="button"
                  data-testid={`toolkit-chip-${chip}`}
                  aria-pressed={query === value}
                  disabled={!ready}
                  onClick={() => {
                    setQuery(query === value ? '' : value);
                    setGroup('all');
                  }}
                >
                  {t(`chips.${chip}.l`)}
                </button>
              );
            })}
          </div>
        </div>
        <CostPreview ready={ready} />
      </section>

      {!q && group === 'all' && (
        <section
          className={s.featured}
          aria-label={t('featured.title')}
          data-testid="toolkit-featured"
        >
          <div className={s.wrap}>
            {FEATURED_TOOL_SLUGS.map((slug) => (
              <Link key={slug} href={href(slug)}>
                <Icon name={getToolMeta(slug)?.icon ?? 'bars'} />
                <div>
                  <h2>{t(`featured.${slug}.t`)}</h2>
                  <p>{ts(`featured.${slug}`)}</p>
                </div>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {!q && group === 'all' && <ProductStories ready={ready} />}

      <section className={`${s.wrap} ${s.directory}`} aria-labelledby="tk-all-title">
        <div className={s.sectionHead}>
          <h2 id="tk-all-title" aria-live="polite">
            {q ? t('all.searchResults', { count: list.length }) : t('all.eyebrow')}
          </h2>
          <div className={s.groups} role="tablist" aria-label={t('tabsLabel')}>
            {groups.map((key, index) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`toolkit-group-${key}`}
                data-testid={`toolkit-group-${key}`}
                disabled={!ready}
                aria-controls="toolkit-results"
                aria-selected={group === key}
                tabIndex={group === key ? 0 : -1}
                onKeyDown={(e) => focusGroup(e, index)}
                onClick={() => setGroup(key)}
              >
                {tc(`groups.${key}`)}
                <span>{groupCount(key)}</span>
              </button>
            ))}
          </div>
        </div>
        <div
          id="toolkit-results"
          role="tabpanel"
          aria-labelledby={`toolkit-group-${group}`}
          className={s.results}
        >
          {list.length === 0 && (
            <div className={s.empty}>
              {t.rich('all.empty', {
                q: query.trim(),
                link: (chunks) => (
                  <button
                    type="button"
                    onClick={() => openContact(whatsappHref(t('all.emptyWa', { q: query.trim() })))}
                  >
                    {chunks}
                  </button>
                ),
              })}
            </div>
          )}
          {list.map((tool) => (
            <Link
              key={tool.slug}
              href={href(tool.slug)}
              className={s.tool}
              data-testid={`toolkit-tool-${tool.slug}`}
            >
              <span className={`${s.icon} ${TOOL_GROUP_CLASS[tool.group]}`}>
                <Icon name={tool.icon} />
              </span>
              <div>
                <h3>{tool.title}</h3>
                <p>{tool.desc}</p>
                <p className={s.outcome}>
                  <ArrowRight size={15} aria-hidden="true" />
                  {tool.result}
                </p>
              </div>
              <footer>
                <LiveStatus label={tc('live')} />
                {tool.hospitality && <span>{t('tagHospitality')}</span>}
                <strong>
                  {t('open')}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </strong>
              </footer>
            </Link>
          ))}
        </div>
      </section>
      <ExcelPreview ready={ready} />
      <section className={s.contact}>
        <div className={s.wrap}>
          <div>
            <h2>{t('cta.title')}</h2>
            <p>{ts('consultation')}</p>
          </div>
          <div>
            <button
              disabled={!ready}
              type="button"
              className={s.primary}
              onClick={() => openContact(whatsappHref(t('cta.waText')))}
            >
              {ts('contact')} <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link href={withLocale(locale, '/tanitim')}>{t('cta.diag')}</Link>
            <a href={`tel:+${WHATSAPP_NUMBER}`}>+{WHATSAPP_NUMBER}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
