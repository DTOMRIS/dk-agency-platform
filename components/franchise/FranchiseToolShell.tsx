import type { ReactNode } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  ChevronDown,
  ClipboardCheck,
  Radar,
  ScanLine,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { inter } from '@/components/home/v2/font';
import s from './franchiseTools.module.css';

const tools = [
  { key: 'readiness', slug: 'hazirliq-testi', Icon: ScanLine },
  { key: 'buyer', slug: 'alici-cheklisti', Icon: ClipboardCheck },
  { key: 'roi', slug: 'roi-kalkulyatoru', Icon: Calculator },
  { key: 'radar', slug: 'radar', Icon: Radar },
  { key: 'franchbook', slug: 'francbuk-generatoru', Icon: BookOpen },
] as const;
type Tool = (typeof tools)[number]['key'];

export default function FranchiseToolShell({
  current,
  children,
}: {
  current: Tool;
  children: ReactNode;
}) {
  const locale = normalizeLocale(useLocale());
  const t = useTranslations('franchiseTools.nav');
  const back = useTranslations('pageBack');
  // Assessments suggest the operations manual only when a brand's result calls for it.
  const links = tools
    .filter(({ key }) => key !== 'franchbook' || (current !== 'buyer' && current !== 'readiness'))
    .map(({ key, slug, Icon }) => (
      <Link
        key={key}
        href={withLocale(locale, '/franchise/' + slug)}
        aria-current={current === key ? 'page' : undefined}
      >
        <Icon size={17} aria-hidden="true" />
        {t(key)}
      </Link>
    ));

  return (
    <div className={`${s.page} ${inter.className}`} data-testid="franchise-tool-shell">
      <nav className={s.nav} aria-label={t('title')}>
        <div className={s.wrap}>
          <Link className={s.back} href={withLocale(locale, '/franchise')} data-back-button="">
            <ArrowLeft size={18} aria-hidden="true" />
            {back('franchise')}
          </Link>
          <div className={s.links}>{links}</div>
          <details className={s.dropdown}>
            <summary>
              {t('title')}
              <ChevronDown size={16} aria-hidden="true" />
            </summary>
            <div>{links}</div>
          </details>
        </div>
      </nav>
      <div className={`${s.wrap} ${s.contents}`}>{children}</div>
    </div>
  );
}
