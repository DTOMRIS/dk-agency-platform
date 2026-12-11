'use client';

import type { NewsTopicKey } from '@/lib/news/topics';
import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { PublicNewsArticle, NewsCategoryKey } from '@/lib/repositories/newsRepository';
import { withLocale, normalizeLocale } from '@/i18n/config';
import { NewsCover, formatInnerDate, stripMarkdown } from '@/components/inner/InnerParts';
import s from './newsroom.module.css';

interface Props {
  initialItems: PublicNewsArticle[];
  excludedIds: number[];
  initialOffset: number;
  total: number;
  category: NewsCategoryKey;
  topic?: NewsTopicKey;
  locale: string;
}

export default function NewsArchive({ initialItems, excludedIds, initialOffset, total, category, topic = 'all', locale }: Props) {
  const t = useTranslations('innerV2.news');
  const [items, setItems] = useState(initialItems);
  const [offset, setOffset] = useState(initialOffset);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const loc = normalizeLocale(locale);

  async function loadMore() {
    if (busy) return;
    setBusy(true);
    setError(false);
    try {
      const query = new URLSearchParams({ locale, category, topic, limit: '12', offset: String(offset) });
      const response = await fetch(`/api/news?${query}`);
      if (!response.ok) throw new Error('News request failed');
      const payload: unknown = await response.json();
      if (!payload || typeof payload !== 'object' || !('data' in payload) || !Array.isArray(payload.data)) throw new Error('Invalid response');
      const incoming = payload.data as PublicNewsArticle[];
      if (incoming.length === 0) throw new Error('Empty news response');
      if (incoming.some((item) => typeof item.id !== 'number' || typeof item.slug !== 'string' || typeof item.title !== 'string')) throw new Error('Invalid story');
      setItems((current) => {
        const seen = new Set([...excludedIds, ...current.map((item) => item.id)]);
        return [...current, ...incoming.filter((item) => {
          if (seen.has(item.id)) return false;
          seen.add(item.id);
          return true;
        })];
      });
      setOffset((current) => current + 12);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={s.archive} aria-labelledby="news-archive-title" data-testid="news-archive">
      <h2 id="news-archive-title">{t('feedTitle')}</h2>
      <div aria-busy={busy}>
        {items.map((item) => (
          <Link key={item.id} href={withLocale(loc, `/haberler/${item.slug}`)} className={s.story}>
            <div className={s.storyImage}><NewsCover category={item.category} categoryLabel={t(`cats.${item.category}`)} source={item.sourceName || t('noSource')} brand={t('brand')} imageUrl={item.imageUrl} alt="" compact sizes="(max-width: 600px) 96px, 160px" /></div>
            <div className={s.storyBody}>
              <small>{t(`cats.${item.category}`)} · {formatInnerDate(item.publishedAt, loc, false)} · {item.sourceName || t('noSource')}</small>
              <h3>{item.title}</h3>
              <p>{stripMarkdown(item.summary)}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className={s.loadArea}>
        <p aria-live="polite">{t('shownCount', { shown: items.length + excludedIds.length, total })}</p>
        {offset < total ? <button type="button" onClick={loadMore} disabled={busy} className={s.loadButton}>{t(busy ? 'loadingMore' : 'loadMore')}</button> : null}
        {error ? <p role="alert">{t('loadError')}</p> : null}
      </div>
    </section>
  );
}
