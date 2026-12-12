'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, ArrowUpRight, BarChart3, Check, Minus, Plus, Receipt, Truck } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { formatNumber } from '@/lib/i18n/format';
import { deliveryContribution, pnlScenario } from '@/lib/toolkit/product-scenarios';
import s from './productStories.module.css';

function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { el.dataset.entered = 'true'; observer.disconnect(); }
    }, { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function ProductStories({ ready }: { ready: boolean }) {
  const t = useTranslations('toolkitStories');
  const locale = normalizeLocale(useLocale());
  const [growth, setGrowth] = useState(0);
  const [commission, setCommission] = useState(30);
  // Illustrative inputs; variable cost moves with sales, fixed cost does not.
  const pnl = pnlScenario(50000, 15500, 26800, growth, 0, 0);
  const delivery = deliveryContribution(30, 30 * commission / 100, 33, 1.5, 3);
  const money = (n: number) => `${formatNumber(n, locale, { maximumFractionDigits: 2 })} ₼`;
  const pnlArt = useEntrance();
  const deliveryArt = useEntrance();
  const href = (path: string) => withLocale(locale, path);
  return <div className={s.stories} data-testid="toolkit-product-stories">
    <section className={s.chapter} aria-labelledby="story-pnl-title" data-testid="toolkit-pnl-story">
      <div className={`${s.art} ${s.blue}`} ref={pnlArt}>
        <div className={s.sheet}>
          <header><span className={s.appIcon}><BarChart3 size={21} aria-hidden="true" /></span><div><b>{t('pnl.screen')}</b><p>{t('sample')}</p></div><span className={s.dots} aria-hidden="true">•••</span></header>
          <div className={s.kpis} aria-live="polite"><div><span>{t('pnl.sales')}</span><strong data-testid="story-pnl-sales">{money(pnl.sales)}</strong></div><div><span>{t('pnl.profit')}</span><strong data-testid="story-pnl-profit">{money(pnl.net)}</strong></div></div>
          <div className={s.waterfall} aria-hidden="true"><i style={{width:`${pnl.variable / pnl.sales * 100}%`}}/><i style={{width:`${pnl.fixed / pnl.sales * 100}%`}}/><i style={{width:`${pnl.net / pnl.sales * 100}%`}}/></div>
          <dl className={s.rows}><div><dt><i className={s.redDot}/>{t('pnl.variable')}</dt><dd>{money(pnl.variable)}</dd></div><div><dt><i className={s.grayDot}/>{t('pnl.fixed')}</dt><dd>{money(pnl.fixed)}</dd></div><div><dt><i className={s.greenDot}/>{t('pnl.profit')}</dt><dd>{money(pnl.net)}</dd></div></dl>
          <div className={s.scenario}><label htmlFor="story-sales-growth">{t('pnl.growth')}<b>+{growth}%</b></label><input style={{background: `linear-gradient(to right, #d63b54 ${growth * 5}%, #dce4ed ${growth * 5}%)`}} id="story-sales-growth" data-testid="story-pnl-growth" type="range" min={0} max={20} step={5} value={growth} disabled={!ready} onChange={e=>setGrowth(e.currentTarget.valueAsNumber)}/><div className={s.ticks}><span>0%</span><span>+20%</span></div></div>
        </div>
        <div className={s.floating} aria-live="polite"><span className={s.signal}><ArrowUpRight size={22} aria-hidden="true"/></span><div><span>{t('pnl.change')}</span><strong data-testid="story-pnl-change">+{money(pnl.delta)}</strong></div></div>
      </div>
      <div className={s.copy}><p className={s.kicker}>{t('pnl.kicker')}</p><h2 id="story-pnl-title">{t('pnl.title')}</h2><p className={s.description}>{t('pnl.description')}</p><ul>{[0,1,2].map(i=><li key={i}><Check size={21} aria-hidden="true"/>{t(`pnl.benefits.${i}`)}</li>)}</ul><Link href={href('/toolkit/pnl')} className={s.action}>{t('pnl.action')}<ArrowRight size={19} aria-hidden="true"/></Link></div>
    </section>
    <section className={`${s.chapter} ${s.reverse}`} aria-labelledby="story-delivery-title" data-testid="toolkit-delivery-story">
      <div className={s.copy}><p className={s.kicker}>{t('delivery.kicker')}</p><h2 id="story-delivery-title">{t('delivery.title')}</h2><p className={s.description}>{t('delivery.description')}</p><ul>{[0,1,2].map(i=><li key={i}><Check size={21} aria-hidden="true"/>{t(`delivery.benefits.${i}`)}</li>)}</ul><Link href={href('/toolkit/delivery-calc')} className={s.action}>{t('delivery.action')}<ArrowRight size={19} aria-hidden="true"/></Link></div>
      <div className={`${s.art} ${s.mint}`} ref={deliveryArt}>
        <div className={s.sources} aria-hidden="true"><span><Receipt size={21}/>{t('delivery.order')}</span><i/><span><Truck size={21}/>{t('delivery.channel')}</span></div>
        <div className={s.sheet}>
          <header><span className={s.appIcon}><Truck size={21} aria-hidden="true"/></span><div><b>{t('delivery.screen')}</b><p>{t('sample')}</p></div></header>
          <div className={s.order}><span>{t('delivery.order')}</span><strong>30 ₼</strong></div>
          <dl className={s.rows}><div><dt>{t('delivery.commission')}</dt><dd>−{money(30 * commission / 100)}</dd></div><div><dt>{t('delivery.food')}</dt><dd>−{money(delivery.foodCost)}</dd></div><div><dt>{t('delivery.other')}</dt><dd>−{money(4.5)}</dd></div></dl>
          <div className={s.net} aria-live="polite"><span>{t('delivery.remaining')}</span><strong data-testid="story-delivery-net">{money(delivery.net)}</strong><p>{t('delivery.note')}</p></div>
        </div>
        <div className={`${s.floating} ${s.commission}`}><div><span>{t('delivery.commission')}</span><div className={s.stepper}><button type="button" disabled={!ready || commission<=0} onClick={()=>setCommission(commission-5)} aria-label={t('delivery.lower')} data-testid="story-commission-down"><Minus size={17}/></button><output>{commission}%</output><button type="button" disabled={!ready || commission>=50} onClick={()=>setCommission(commission+5)} aria-label={t('delivery.raise')} data-testid="story-commission-up"><Plus size={17}/></button></div></div><p>{t('delivery.contract')}</p></div>
      </div>
    </section>
  </div>;
}
