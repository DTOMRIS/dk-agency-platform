'use client';

/**
 * @file BookStoryCard.tsx
 * @purpose TASK-0604 (owner 2026-12-22: «ana sayfada kitaplarla ilgili popup»). Small corner card that leads
 *          to a true story from a TQTA book, not to a price. Never covers the page (Google: intrusive
 *          interstitials; NN/g: one small, closable, non-blocking box): appears after half the page, once per
 *          session, «×»/Esc hides it for 14 days, waits until the cookie bar is answered.
 *          Replaces the KAZAN question bubble on the home page, so only one box ever opens there.
 */

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { trackHomeEvent } from '@/lib/analytics/homeEvents';
import { BOOK_STORY, bookStoryDismissed } from '@/lib/books/book-story';
import { TQTA_BOOKS } from '@/lib/books/tqta-books';

const SESSION_KEY = 'dk_book_story_seen';
const DISMISS_KEY = 'dk_book_story_dismissed_at';
const COOKIE_KEY = 'dk-cookie-consent';

function mayShow(): boolean {
  try {
    if (!window.localStorage.getItem(COOKIE_KEY)) return false;
    if (window.sessionStorage.getItem(SESSION_KEY)) return false;
    return !bookStoryDismissed(Number(window.localStorage.getItem(DISMISS_KEY) || 0), Date.now());
  } catch {
    return false;
  }
}

function rememberClosed() {
  try {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
  } catch {
    /* storage blocked */
  }
  trackHomeEvent({ event: 'book_story_close', section: BOOK_STORY.slug });
}

export default function BookStoryCard() {
  const t = useTranslations('homeBooks.story');
  const locale = normalizeLocale(useLocale());
  const [show, setShow] = useState(false);
  const book = TQTA_BOOKS.find((item) => item.key === BOOK_STORY.bookKey);

  useEffect(() => {
    if (navigator.webdriver) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0 || window.scrollY / max < 0.5 || !mayShow()) return;
      window.removeEventListener('scroll', onScroll);
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        /* storage blocked */
      }
      setShow(true);
      trackHomeEvent({ event: 'book_story_view', section: BOOK_STORY.slug });
    };
    const onKazan = () => setShow(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('kazan:open', onKazan);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('kazan:open', onKazan);
    };
  }, []);

  useEffect(() => {
    if (!show) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      rememberClosed();
      setShow(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  if (!show || !book) return null;

  return (
    <aside
      aria-label={t('aria')}
      data-testid="book-story-card"
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-[69] flex gap-3 rounded-2xl border border-[#E4DCCD] bg-white p-3 text-slate-900 shadow-[0_18px_44px_-18px_rgba(15,23,42,0.55)] sm:inset-x-auto sm:right-6 sm:w-[370px] sm:gap-4 sm:p-4 lg:bottom-[6.5rem] lg:right-8"
    >
      <Image src={book.cover} alt="" width={66} height={91} className="h-[70px] w-[51px] shrink-0 rounded object-contain sm:h-[91px] sm:w-[66px]" />
      <div className="min-w-0 flex-1">
        <p className="pr-9 text-[15px] font-bold leading-snug text-slate-900 sm:text-base">{t('title')}</p>
        <p className="mt-1 text-[13px] leading-5 text-slate-700">{t('body')}</p>
        <Link
          href={withLocale(locale, `/blog/${BOOK_STORY.slug}`)}
          data-testid="book-story-cta"
          onClick={() => {
            trackHomeEvent({ event: 'book_story_click', section: BOOK_STORY.slug });
            setShow(false);
          }}
          className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-dk-red-strong px-4 text-sm font-bold text-white hover:bg-dk-red-deep"
        >
          {t('cta')}
        </Link>
      </div>
      <button
        type="button"
        onClick={() => {
          rememberClosed();
          setShow(false);
        }}
        aria-label={t('close')}
        data-testid="book-story-close"
        className="absolute right-0 top-0 grid h-11 w-11 place-items-center rounded-full text-slate-700 hover:text-slate-900"
      >
        <X size={18} aria-hidden="true" />
      </button>
    </aside>
  );
}
