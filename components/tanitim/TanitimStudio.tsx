'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ClipboardCheck, Clock3, Flame, RotateCcw } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { formatNumber } from '@/lib/i18n/format';
import { whatsappHref } from '@/lib/contact-channels';
import { openContact } from '@/lib/contact/message-form';
import { inter } from '@/components/home/v2/font';
import { ExcelPreview } from '@/components/toolkit/ToolkitPreviews';
import s from './tanitimStudio.module.css';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
type Shift = 'morning' | 'evening';
const initialChecks = { morning: [true, true, false], evening: [true, false, false] };

function Artwork({ children, tone = 'blue' }: { children: ReactNode; tone?: 'blue' | 'mint' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { element.dataset.entered = 'true'; observer.disconnect(); }
    }, { threshold: .12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`${s.art} ${s[tone]}`}>{children}</div>;
}

export default function TanitimStudio() {
  const t = useTranslations('tanitimPage');
  const locale = normalizeLocale(useLocale());
  const ready = useSyncExternalStore(subscribe, clientReady, serverReady);
  const [revenue, setRevenue] = useState(60000);
  const [actual, setActual] = useState(38);
  const [target, setTarget] = useState(30);
  const [shift, setShift] = useState<Shift>('morning');
  const [checks, setChecks] = useState(initialChecks);
  const done = checks[shift].filter(Boolean).length;
  const gap = Math.max(0, revenue * (actual - target) / 100);
  const money = (value: number) => `${formatNumber(value, locale, { maximumFractionDigits: 0 })} ₼`;
  const href = (path: string) => withLocale(locale, path);
  const contact = (demo = false) => openContact(whatsappHref(t(demo ? 'contact.demoMessage' : 'contact.message')));
  const contactButton = (demo = false, className = s.primary, testId?: string) => <button type="button" disabled={!ready} className={className} data-testid={testId} onClick={() => contact(demo)}>{t(demo ? 'contact.demo' : 'contact.action')}<ArrowRight size={18} aria-hidden="true" /></button>;
  return <div className={`${s.page} ${inter.className}`}>
    <section className={s.hero} aria-labelledby="tanitim-title">
      <Image src="/images/franchise/franchise-studio-service-v1.webp" alt={t('hero.photo')} fill sizes="100vw" preload className={s.heroPhoto} />
      <div className={`${s.wrap} ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <div className={s.eyebrow}><Link href={href('/')} aria-label={t('home')} data-back-button=""><ArrowLeft size={18}/></Link>{t('hero.eyebrow')}</div>
          <h1 id="tanitim-title">{t('hero.title')}</h1><p>{t('hero.description')}</p>
          <div className={s.actions}>{contactButton(false, s.primary, 'tanitim-diagnosis')}<a href="#p-ocaq" className={s.heroLink}>{t('hero.demo')}<ArrowDown size={17}/></a></div>
        </div>
        <div className={s.brief} data-testid="tanitim-brief">
          <header><span className={s.brandIcon}><Flame size={24}/></span><div><h2>OCAQ</h2><p>{t('sample')}</p></div></header>
          <div className={s.briefTotal}><span>{t('ocaq.briefTitle')}</span><strong>{done}<small> / 3</small></strong></div>
          <ul>{[0,1,2].map(i=><li key={i}><span className={checks[shift][i] ? s.doneIcon : s.waitIcon}>{checks[shift][i] ? <Check size={15}/> : <Clock3 size={15}/>}</span><span>{t(`ocaq.tasks.${shift}.${i}`)}</span></li>)}</ul>
          <a href="#p-ocaq">{t('hero.openShift')}<ArrowUpRight size={17}/></a>
        </div>
      </div><div className={`${s.wrap} ${s.photoCaption}`}>{t('hero.photoLabel')}</div>
    </section>
    <nav className={s.routeStrip} aria-label={t('nav.label')}><div className={s.wrap}>{['cost','staff','ocaq'].map((key,i)=><a key={key} href={['#hesabla','#kadr','#p-ocaq'][i]}><span>0{i+1}</span><b>{t(`nav.${key}`)}</b><ArrowDown size={16}/></a>)}</div></nav>
    <section className={`${s.wrap} ${s.chapter}`} id="hesabla" aria-labelledby="cost-title">
      <div className={s.copy} id="p-food"><p className={s.kicker}>{t('cost.kicker')}</p><h2 id="cost-title">{t('cost.title')}</h2><p className={s.description}>{t('cost.description')}</p><ul>{[0,1,2].map(i=><li key={i}><Check size={21}/>{t(`cost.benefits.${i}`)}</li>)}</ul><Link className={s.textLink} href={href('/toolkit/food-cost')}>{t('cost.tool')}<ArrowUpRight size={18}/></Link></div>
      <Artwork><div className={s.sheet} data-testid="tanitim-cost"><header><div><h3>{t('cost.screen')}</h3><p>{t('sample')}</p></div><button type="button" disabled={!ready} aria-label={t('reset')} onClick={()=>{setRevenue(60000);setActual(38);setTarget(30);}}><RotateCcw size={18}/></button></header><div className={s.costInputs}>{[{key:'revenue',value:revenue,min:15000,max:250000,step:5000,set:setRevenue},{key:'actual',value:actual,min:20,max:50,step:1,set:setActual},{key:'target',value:target,min:20,max:40,step:1,set:setTarget}].map(field=><div className={s.field} key={field.key}><label htmlFor={`cost-${field.key}`}>{t(`cost.${field.key}`)}<b>{field.key==='revenue'?money(field.value):`${field.value}%`}</b></label><input type="range" id={`cost-${field.key}`} data-testid={`tanitim-${field.key}`} min={field.min} max={field.max} step={field.step} value={field.value} disabled={!ready} onChange={e=>field.set(e.currentTarget.valueAsNumber)}/></div>)}</div><div className={s.costNumbers} aria-live="polite"><div><span>{t('cost.current')}</span><b>{money(revenue*actual/100)}</b></div><div><span>{t('cost.planned')}</span><b>{money(revenue*target/100)}</b></div></div></div><div className={s.floating} aria-live="polite"><span>{t('cost.gap')}</span><strong data-testid="tanitim-gap">{money(gap)}</strong><p>{t('cost.annual', { amount: money(gap * 12) })}</p><p>{t('cost.note')}</p></div></Artwork>
    </section>
    <div id="kadr" className={s.staff}><div className={s.wrap}><p className={s.kicker}>{t('staff.kicker')}</p><h2>{t('staff.title')}</h2><p className={s.description}>{t('staff.description')}</p></div><ExcelPreview ready={ready} initialSample="isci-xerci" /></div>
    <div id="modullar"><section className={`${s.wrap} ${s.chapter} ${s.reverse}`} id="p-ocaq" aria-labelledby="ocaq-title" data-testid="tanitim-ocaq">
      <Artwork tone="mint"><div className={s.sheet}><header><span className={s.brandIcon}><ClipboardCheck size={22}/></span><div><h3>{t('ocaq.screen')}</h3><p>{t('sample')}</p></div><b className={s.counter} data-testid="ocaq-progress">{done} / 3</b></header><div className={s.shiftPicker} role="group" aria-label={t('ocaq.shift')} >{(['morning','evening'] as const).map(key=><button type="button" key={key} disabled={!ready} aria-pressed={shift===key} data-testid={`ocaq-${key}`} onClick={()=>setShift(key)}>{t(`ocaq.${key}`)}</button>)}</div><div className={s.checks}>{checks[shift].map((checked,i)=><label key={`${shift}-${i}`} className={s.checkRow}><input type="checkbox" checked={checked} disabled={!ready} data-testid={`ocaq-check-${i}`} onChange={()=>setChecks(prev=>({...prev,[shift]:prev[shift].map((value,index)=>index===i?!value:value)}))}/><span><b>{t(`ocaq.tasks.${shift}.${i}`)}</b><small>{t(`ocaq.roles.${i}`)}</small></span><em>{t(checked?'ocaq.done':'ocaq.waiting')}</em></label>)}</div><div className={s.localNote}>{t('ocaq.localNote')}</div></div><div className={`${s.floating} ${s.handover}`}><Clock3 size={25}/><div><b>{t('ocaq.handover')}</b><p>{t('ocaq.handoverNote')}</p></div></div></Artwork>
      <div className={s.copy}><p className={s.kicker}>{t('ocaq.kicker')}</p><h2 id="ocaq-title">{t('ocaq.title')}</h2><p className={s.description}>{t('ocaq.description')}</p><ul>{[0,1,2].map(i=><li key={i}><Check size={21}/>{t(`ocaq.benefits.${i}`)}</li>)}</ul>{contactButton(true,s.primary,'ocaq-demo')}<p className={s.access}>{t('ocaq.access')}</p></div>
    </section></div>
    <section className={s.process} id="nece" aria-labelledby="process-title"><div className={s.wrap}><p className={s.kicker}>{t('process.kicker')}</p><h2 id="process-title">{t('process.title')}</h2><ol>{[0,1,2].map(i=><li key={i}><span>0{i+1}</span><h3>{t(`process.steps.${i}.title`)}</h3><p>{t(`process.steps.${i}.body`)}</p></li>)}</ol></div></section>
    <section className={`${s.wrap} ${s.ecosystem}`} id="ekosistem" aria-label={t('tools.title')}><div><h2>{t('tools.title')}</h2><p>{t('tools.description')}</p></div><div>{[{key:'pnl',path:'/toolkit/pnl',id:'p-pnl'},{key:'delivery',path:'/toolkit/delivery-calc',id:'p-del'},{key:'menu',path:'/toolkit/menu-matrix',id:'p-menu'},{key:'kazan',path:'/kazan-ai',id:'p-kazan'}].map(item=><Link key={item.key} id={item.id} href={href(item.path)}>{t(`tools.${item.key}`)}<ArrowUpRight size={18}/></Link>)}</div></section>
    <section className={s.closing} id="xidmet"><div className={s.wrap}><div><p className={s.kicker}>{t('closing.kicker')}</p><h2>{t('closing.title')}</h2><p>{t('closing.description')}</p><span id="qurucu">Doğan Tomris · DK Agency</span></div><div>{contactButton(false,s.primary,'tanitim-closing-contact')}<Link className={s.textLink} href={href('/toolkit')}>{t('closing.tools')}<ArrowUpRight size={18}/></Link></div></div></section>
  </div>;
}
