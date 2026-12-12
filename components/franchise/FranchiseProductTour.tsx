'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  CookingPot,
  GraduationCap,
  LockKeyhole,
  Minus,
  Plus,
  Store,
} from 'lucide-react';
import { normalizeLocale, withLocale } from '@/i18n/config';
import { FRANCHBOOK_OUTLINE } from '@/lib/data/franchbookOutline';
import {
  BUYER_QUESTION_COUNT,
  BUYER_SCORE_OPTIONS,
  getBuyerVerdict,
  getBuyerWeakestIndex,
} from '@/lib/data/franchiseBuyer';
import {
  QUESTION_COUNT,
  QUESTION_SCORES,
  getVerdict,
  getWeakestIndex,
  rescaleToPercent,
} from '@/lib/data/franchiseReadiness';
import { formatNumber } from '@/lib/i18n/format';
import { FOOD_COST_EXAMPLE, usableLineCost } from '@/lib/toolkit/food-cost';
import { useFranchiseReady } from './useFranchiseReady';
import s from './franchiseSaas.module.css';

function Chapter({
  name,
  title,
  kicker,
  benefits,
  action,
  children,
}: {
  name: 'assessment' | 'manual' | 'food';
  title: string;
  kicker: string;
  benefits: string[];
  action: ReactNode;
  children: ReactNode;
}) {
  const artwork = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = artwork.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.dataset.entered = 'true';
        observer.disconnect();
      },
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={`franchise-${name}`}
      aria-labelledby={`${name}-title`}
      className={`${s.wrap} ${s.chapter} ${s[name]}`}
      data-testid={`franchise-${name}-workspace`}
    >
      <div className={s.intro}>
        <p className={s.kicker}>{kicker}</p>
        <h2 id={`${name}-title`}>{title}</h2>
        <ul>
          {benefits.map((benefit) => (
            <li key={benefit}>
              <Check size={23} strokeWidth={2.4} aria-hidden="true" />
              {benefit}
            </li>
          ))}
        </ul>
        {action}
      </div>
      <div ref={artwork} className={s.art}>
        {children}
      </div>
    </section>
  );
}

// Complete illustrative assessments. Both samples use the same scoring scale,
// rounding and weakest-answer lookup as FranchiseQuiz, without saving answers.
const ownerAnswers = [3, 2, 1, 2, 2, 0, 2, 1, 2, 3, 1, 2];
const buyerAnswers = [2, 1, 2, 1, 2, 2, 0, 1, 1];

function Assessment({ ownerHref, buyerHref }: { ownerHref: string; buyerHref: string }) {
  const t = useTranslations('franchiseSaas');
  const ready = useFranchiseReady();
  const [buyer, setBuyer] = useState(false);
  const quiz = useTranslations(buyer ? 'franchiseBuyer' : 'franchiseReadiness');
  const role = buyer ? 'buyer' : 'owner';
  const answers = buyer ? buyerAnswers : ownerAnswers;
  const scale = buyer ? BUYER_SCORE_OPTIONS : QUESTION_SCORES;
  const count = buyer ? BUYER_QUESTION_COUNT : QUESTION_COUNT;
  const scores = answers.map((answer) => scale[answer]);
  const average = Math.round(scores.reduce<number>((sum, value) => sum + value, 0) / count);
  const verdict = buyer ? getBuyerVerdict(average) : getVerdict(average);
  const weakest = buyer ? getBuyerWeakestIndex(scores) : getWeakestIndex(scores);
  const display = (score: number) => rescaleToPercent(score, scale[0], scale[scale.length - 1]);
  const score = display(average);

  return (
    <Chapter
      name="assessment"
      title={t(`assessment.${role}.title`)}
      kicker={t(`assessment.${role}.label`)}
      benefits={[0, 1, 2].map((i) => t(`assessment.${role}.benefits.${i}`, { count }))}
      action={
        <Link className={s.primary} href={buyer ? buyerHref : ownerHref}>
          {t(`assessment.${role}.action`)}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      }
    >
      <div className={s.report} data-testid="franchise-sample-result">
        <div className={s.switcher} role="group" aria-label={t('assessment.audience')}>
          {(['owner', 'buyer'] as const).map((key) => (
            <button
              type="button"
              disabled={!ready}
              aria-pressed={role === key}
              aria-controls="franchise-assessment-preview"
              key={key}
              data-testid={`franchise-preview-${key}`}
              onClick={() => setBuyer(key === 'buyer')}
            >
              {t(`assessment.${key}.label`)}
            </button>
          ))}
        </div>
        <div id="franchise-assessment-preview" aria-live="polite">
          <p className={s.sample}>{t('sample')}</p>
          <div className={s.score}>
            <div style={{ background: `conic-gradient(var(--tone) ${score}%, #e8eef5 0)` }}>
              <span>{score}%</span>
            </div>
            <div>
              <p>{t(`assessment.${role}.result`, { count })}</p>
              <h3>{quiz(`verdict.${verdict}.title`)}</h3>
            </div>
          </div>
          <dl className={s.scores}>
            {[0, 1, 2].map((index) => (
              <div key={index}>
                <dt>{quiz(`questions.${index}.cat`)}</dt>
                <dd>
                  <span aria-hidden="true" style={{ width: `${display(scores[index])}%` }} />
                  {display(scores[index])}%
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className={s.finding} aria-live="polite">
        <ClipboardCheck size={22} aria-hidden="true" />
        <div>
          <p>{t('hero.weakest')}</p>
          <strong>{quiz(`questions.${weakest}.cat`)}</strong>
          <q>{quiz(`questions.${weakest}.options.${answers[weakest]}`)}</q>
        </div>
      </div>
    </Chapter>
  );
}

const samplePages = [
  { key: 'quality_control', icon: ClipboardCheck },
  { key: 'education_training', icon: GraduationCap },
  { key: 'opening', icon: Store },
] as const;

function Manual({ href }: { href: string }) {
  const t = useTranslations('franchiseSaas.manual');
  const book = useTranslations('franchise.franchbook');
  const ready = useFranchiseReady();
  const [active, setActive] = useState<(typeof samplePages)[number]['key']>('quality_control');
  const section = FRANCHBOOK_OUTLINE.findIndex((item) => item.key === active) + 1;
  return (
    <Chapter
      name="manual"
      title={t('title')}
      kicker={t('eyebrow')}
      benefits={[0, 1, 2].map((i) => t(`benefits.${i}`, { count: FRANCHBOOK_OUTLINE.length }))}
      action={
        <>
          <p className={s.plan}>
            <LockKeyhole size={15} aria-hidden="true" />
            {t('access')}
          </p>
          <Link href={href} className={s.primary}>
            {t('action')}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </>
      }
    >
      <div className={s.bookTabs} role="group" aria-label={t('example')}>
        {samplePages.map(({ key, icon: Icon }) => (
          <button
            type="button"
            key={key}
            disabled={!ready}
            aria-pressed={key === active}
            aria-controls="franchise-manual-content"
            data-testid={`franchise-manual-page-${key}`}
            onClick={() => setActive(key)}
          >
            <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
            {book(`sections.${key}`)}
          </button>
        ))}
      </div>
      <div
        className={s.sheet}
        data-testid="franchise-manual"
        id="franchise-manual-content"
        aria-live="polite"
      >
        <header>
          <BookOpen size={19} aria-hidden="true" />
          {t('example')}
          <span>
            {section} / {FRANCHBOOK_OUTLINE.length}
          </span>
        </header>
        <h3>{book(`sections.${active}`)}</h3>
        <dl>
          {(['purpose', 'procedure', 'controls', 'template'] as const).map((key) => (
            <div key={key}>
              <dt>{book(`result.${key}`)}</dt>
              <dd>{t(`${active}.${key}`)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Chapter>
  );
}

const { ingredients, menuPrice } = FOOD_COST_EXAMPLE;
const costs = ingredients.map((line) => usableLineCost(line) ?? 0);
const portionCost = costs.reduce((sum, cost) => sum + cost, 0);

function FoodCost({ href }: { href: string }) {
  const t = useTranslations('franchiseSaas');
  const cost = useTranslations('toolkit.foodCost');
  const locale = useLocale();
  const ready = useFranchiseReady();
  const [price, setPrice] = useState<number>(menuPrice);
  const money = (amount: number) =>
    `${formatNumber(amount, locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₼`;
  const share = formatNumber((100 * portionCost) / price, locale, { maximumFractionDigits: 1 });
  return (
    <Chapter
      name="food"
      title={t('food.title')}
      kicker={t('food.label')}
      benefits={[0, 1, 2].map((i) => t(`food.benefits.${i}`))}
      action={
        <Link href={href} className={s.primary}>
          {t('food.action')}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      }
    >
      <div className={s.recipe}>
        <header>
          <CookingPot size={22} aria-hidden="true" />
          {cost('recipeCardTitle')}
        </header>
        <p className={s.sample}>{t('sample')}</p>
        <table>
          <thead>
            <tr>
              <th scope="col">{cost('colProduct')}</th>
              <th scope="col">{cost('colQuantity')}</th>
              <th scope="col">{cost('colTotal')}</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map((line, index) => (
              <tr key={index}>
                <th scope="row">{cost(`defaultIng${index + 1}Name`)}</th>
                <td>
                  {line.quantity * 1000} {cost(line.unit === 'kq' ? 'units.g' : 'units.ml')}
                </td>
                <td>{money(costs[index])}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={s.costRow}>
          {cost('statPortionCost')}
          <strong>{money(portionCost)}</strong>
        </div>
      </div>
      <div className={s.price}>
        <div>
          <p>{cost('labelMenuPrice')}</p>
          <div className={s.stepper}>
            <button
              type="button"
              disabled={!ready || price <= 1}
              aria-label={t('food.lower')}
              data-testid="franchise-cost-down"
              onClick={() => setPrice(price - 1)}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <output>{price}</output>
            <button
              type="button"
              disabled={!ready}
              aria-label={t('food.raise')}
              data-testid="franchise-cost-up"
              onClick={() => setPrice(price + 1)}
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div aria-live="polite">
          <p>{cost('statFoodCost')}</p>
          <strong data-testid="franchise-cost-share">{share}%</strong>
        </div>
      </div>
    </Chapter>
  );
}

export default function FranchiseProductTour() {
  const locale = normalizeLocale(useLocale());
  return (
    <>
      <Assessment
        ownerHref={withLocale(locale, '/franchise/hazirliq-testi?start=1')}
        buyerHref={withLocale(locale, '/franchise/alici-cheklisti')}
      />
      <Manual href={withLocale(locale, '/franchise/francbuk-generatoru')} />
      <FoodCost href={withLocale(locale, '/toolkit/food-cost')} />
    </>
  );
}
