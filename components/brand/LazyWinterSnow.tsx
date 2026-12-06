'use client';
/** TASK-0578: mounts the snow canvas only in season, without reduced motion, and only after the page is idle. */
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { isSnowSeason } from '@/lib/brand/seasonal';

const WinterSnow = dynamic(() => import('./WinterSnow'), { ssr: false });

export default function LazyWinterSnow() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isSnowSeason(Date.now())) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;
    const onChange = () => { if (media.matches) setShow(false); };
    media.addEventListener('change', onChange);
    const start = () => setShow(true);
    // Safari has no requestIdleCallback: fall back to a short timer.
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const handle = hasIdle ? window.requestIdleCallback(start, { timeout: 3000 }) : globalThis.setTimeout(start, 1500);
    return () => {
      media.removeEventListener('change', onChange);
      if (hasIdle) window.cancelIdleCallback(handle as number);
      else globalThis.clearTimeout(handle);
    };
  }, []);

  return show ? <WinterSnow /> : null;
}
