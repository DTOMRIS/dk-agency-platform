'use client';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight, ClipboardCheck, FileText, Route } from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import s from './franchiseReview.module.css';

export default function FranchiseQuizIntro({ namespace, count, start, disabled = false, manual = false }: { namespace: string; count: number; start: () => void; disabled?: boolean; manual?: boolean }) {
  const t = useTranslations(namespace);
  const review = useTranslations('franchiseReview');
  const locale = normalizeLocale(useLocale());
  return <section className={s.intro}>
    <div className={s.introCopy}><p className={s.kicker}>{t('badge')}</p><h1>{t('title')}</h1><p className={s.lead}>{t('subtitle')}</p><p className={s.boundary}>{review(manual?'manualBoundary':'boundary')}</p>{manual && <p className={s.kicker}>{t('locked.badge')}</p>}<button type="button" onClick={start} disabled={disabled} className={s.primary} data-testid="franchise-assessment-start">{t('startCta').replace(/\s*[→↗]\s*$/u, '')}<ArrowRight size={18}/></button><Link href={withLocale(locale,'/kitablar#markani-coxalt')} className={s.book}>{review('book')}<ArrowRight size={16}/></Link></div>
    <div className={s.roadmap}><div className={s.roadmapHeader}><ClipboardCheck size={22}/><div><strong>{review(manual?'manualPlan':'plan')}</strong><p>{review('count',{count})}</p></div></div><ol>{[ClipboardCheck,FileText,Route].map((Icon,i)=><li key={i}><span><Icon size={20}/></span><div><b>{review(`steps.${i}.title`)}</b><p>{review(`steps.${i}.body`)}</p></div></li>)}</ol><div className={s.roadmapFoot}>{review('privacy')}</div></div>
  </section>;
}
