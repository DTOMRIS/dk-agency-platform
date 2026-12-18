/**
 * Structured data (JSON-LD) builders for AI search visibility (SEO + AEO + GEO).
 * Emit a single `@graph` script per page combining Article + BreadcrumbList +
 * Organization so ChatGPT / Perplexity / Google AI Overviews can extract and
 * cite the content reliably.
 */

import { normalizeLocale } from '@/i18n/config';
import { TELEGRAM_URL, WHATSAPP_NUMBER } from '@/lib/contact-channels';

export type JsonLd = Record<string, unknown>;

export const SITE_URL = 'https://dkagency.com.tr';
const ORG_NAME = 'DK Agency';
const ORG_LOGO = `${SITE_URL}/icon-512.png`;
const ABOUT_URL = `${SITE_URL}/haqqimizda`;

/** Absolute URL for a path in the given locale (az = no prefix). */
export function localeUrl(rawLocale: string | null | undefined, path: string): string {
  // Root mirrors (L-038) pass no locale param → undefined; never emit `/undefined/...` (TASK-0474).
  const locale = normalizeLocale(rawLocale);
  const prefix = locale === 'az' ? '' : `/${locale}`;
  const clean = path === '/' ? '' : path;
  return `${SITE_URL}${prefix}${clean}` || SITE_URL;
}

/**
 * Public profiles. TASK-0575 (owner 2026-12-06): the old list guessed `/dkagency` handles — the Instagram one
 * is someone else's (0 posts). Real accounts: Instagram @dkagencybaku, LinkedIn company/dkagency, Facebook page
 * id 100075735679872. No Twitter/X or YouTube account.
 */
export const INSTAGRAM_URL = 'https://www.instagram.com/dkagencybaku/';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/dkagency';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100075735679872';
export const ORG_SAME_AS = [INSTAGRAM_URL, LINKEDIN_URL, FACEBOOK_URL, TELEGRAM_URL];

/** Founder Person @id — blog authors and the About page point here (TASK-0475). */
export const FOUNDER_ID = `${SITE_URL}/haqqimizda#dogan-tomris`;
export const FOUNDER_NAME = 'Doğan Tomris';

/**
 * Organization entity — establishes brand identity in AI knowledge graphs.
 * Only facts the site itself publishes (footer legal line, /elaqe, /haqqimizda, /tanitim).
 * TASK-0513: owner confirmed (2026-10-08) the social handles in components/layout/SocialIcons.tsx and
 * the WhatsApp number (already public on /tanitim) — `sameAs` + WhatsApp `contactPoint` added.
 */
export function organizationNode(): JsonLd {
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: ORG_NAME,
    legalName: 'DENİS TOMRİS MMC',
    taxID: '1405471681',
    url: SITE_URL,
    logo: { '@type': 'ImageObject', url: ORG_LOGO, width: 512, height: 512 },
    image: ORG_LOGO,
    foundingDate: '2010',
    founder: { '@id': FOUNDER_ID },
    email: 'info@dkagency.com.tr',
    address: { '@type': 'PostalAddress', addressLocality: 'Bakı', addressCountry: 'AZ' },
    areaServed: [
      { '@type': 'Country', name: 'Azerbaijan' },
      { '@type': 'Country', name: 'Türkiye' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: `+${WHATSAPP_NUMBER}`,
      url: `https://wa.me/${WHATSAPP_NUMBER}`,
      email: 'info@dkagency.com.tr',
      availableLanguage: ['az', 'ru', 'en', 'tr'],
      areaServed: 'AZ',
    },
    sameAs: ORG_SAME_AS,
    knowsAbout: [
      'HoReCa',
      'restaurant consulting',
      'food cost',
      'P&L',
      'delivery commission',
      'menu engineering',
      'restaurant operations control',
      'franchising',
      'hotel and guest house operations',
    ],
  };
}

const FOUNDER_DESCRIPTION: Record<string, string> = {
  az: 'DK Agency-nin qurucusu. 40 ildir HoReCa sektorunda: Türkiyə, Azərbaycan, Rusiya və Gürcüstanda restoran və otel layihələri.',
  ru: 'Основатель DK Agency. 40 лет в секторе HoReCa: ресторанные и гостиничные проекты в Турции, Азербайджане, России и Грузии.',
  en: 'Founder of DK Agency. 40 years in the HoReCa sector: restaurant and hotel projects in Türkiye, Azerbaijan, Russia and Georgia.',
  tr: 'DK Agency kurucusu. 40 yıldır HoReCa sektöründe: Türkiye, Azerbaycan, Rusya ve Gürcistan’da restoran ve otel projeleri.',
};

/** Founder Person entity (E-E-A-T: who stands behind the content). */
export function personNode(rawLocale?: string | null): JsonLd {
  const locale = normalizeLocale(rawLocale);
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: FOUNDER_NAME,
    jobTitle: locale === 'az' ? 'Qurucu' : locale === 'ru' ? 'Основатель' : locale === 'tr' ? 'Kurucu' : 'Founder',
    description: FOUNDER_DESCRIPTION[locale],
    image: `${SITE_URL}/images/founder/dogan-tomris-portrait.jpg`,
    url: localeUrl(locale, '/haqqimizda'),
    worksFor: { '@id': `${SITE_URL}/#organization` },
    knowsAbout: ['HoReCa', 'restaurant management', 'food cost', 'franchising', 'hospitality'],
  };
}

export type ServiceItem = { name: string; description: string; url: string; free?: boolean };

/**
 * TASK-0513: homepage service catalog — built only from on-page copy (homeV2 ecosystem list and the
 * «Pulsuz diaqnostika» step). `free` items carry a 0 AZN offer because the page says they are free.
 */
export function serviceCatalogNode(name: string, items: ServiceItem[]): JsonLd {
  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/#services`,
    name,
    itemListElement: items.map((item) => ({
      '@type': 'Offer',
      ...(item.free ? { price: '0', priceCurrency: 'AZN' } : {}),
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.description,
        url: item.url,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Azerbaijan' },
      },
    })),
  };
}

/** WebSite entity — reinforces the brand site in AI knowledge graphs. */
export function websiteNode(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: ORG_NAME,
    url: SITE_URL,
    // TASK-0513: sayt 4 dildədir (az prefikssiz, /ru, /en, /tr).
    inLanguage: ['az', 'ru', 'en', 'tr'],
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

/** Breadcrumb trail — helps AI understand site structure. */
export function breadcrumbNode(items: Array<{ name: string; url: string }>): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export type ArticleNodeInput = {
  headline: string;
  description: string;
  url: string;
  image?: string;
  authorName: string;
  datePublished: string;
  dateModified: string;
  inLanguage: string;
  keywords?: string;
  articleSection?: string;
  wordCount?: number;
  isAccessibleForFree: boolean;
};

/** BlogPosting entity with publisher.logo (required for Article rich results). */
export function articleNode(input: ArticleNodeInput): JsonLd {
  return {
    '@type': 'BlogPosting',
    headline: input.headline,
    description: input.description,
    image: input.image ? [input.image] : undefined,
    url: input.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
    // Founder-authored posts link to the Person entity; other bylines stay a plain Person (TASK-0475).
    author: /tomris/i.test(input.authorName)
      ? { '@type': 'Person', '@id': FOUNDER_ID, name: FOUNDER_NAME, url: ABOUT_URL }
      : { '@type': 'Person', name: input.authorName },
    publisher: organizationNode(),
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: input.inLanguage,
    keywords: input.keywords,
    articleSection: input.articleSection,
    wordCount: input.wordCount,
    isAccessibleForFree: input.isAccessibleForFree,
  };
}

/**
 * Extract FAQ pairs from markdown. Looks for an FAQ section heading
 * (FAQ / Suallar / Sual-Cavab / Tez-tez verilən suallar) then reads the
 * questions under it as `### question` headings or `**question?**` bold lines.
 * Returns [] when no FAQ section is present (so no FAQPage is emitted).
 */
export function extractFaqFromMarkdown(md: string): Array<{ question: string; answer: string }> {
  if (!md) return [];
  const lines = md.split('\n');
  const headingRe = /^(#{2,4})\s*(.+?)\s*$/;
  const faqLabel = /(faq|sual-?cavab|tez-?tez ver|suallar)/i;

  let start = -1;
  let faqLevel = 0;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(headingRe);
    if (m && faqLabel.test(m[2])) {
      start = i + 1;
      faqLevel = m[1].length;
      break;
    }
  }
  if (start === -1) return [];

  // Section ends at the next heading of level <= faqLevel.
  let end = lines.length;
  for (let i = start; i < lines.length; i++) {
    const m = lines[i].match(headingRe);
    if (m && m[1].length <= faqLevel) {
      end = i;
      break;
    }
  }

  const section = lines.slice(start, end);
  const faqs: Array<{ question: string; answer: string }> = [];
  let q = '';
  let a: string[] = [];

  const pushPair = () => {
    const answer = a.join(' ').replace(/\s+/g, ' ').trim();
    if (q && answer) faqs.push({ question: q, answer });
  };

  for (const raw of section) {
    const line = raw.trim();
    const sub = line.match(/^#{3,4}\s*(.+?)\s*$/);
    const bold = line.match(/^\*\*(.+?\?)\*\*\s*(.*)$/);
    if (sub) {
      pushPair();
      q = sub[1].replace(/[*_`]/g, '').trim();
      a = [];
    } else if (bold) {
      pushPair();
      q = bold[1].replace(/[*_`]/g, '').trim();
      a = bold[2] ? [bold[2]] : [];
    } else if (q && line) {
      // strip leading list/quote/heading markers + emphasis, keep in-word hyphens
      a.push(line.replace(/^[-*>#\s]+/, '').replace(/[*_`]/g, ''));
    }
  }
  pushPair();
  return faqs.slice(0, 10);
}

/** FAQPage entity — highest immediate impact for answer engines (AEO). */
export function faqNode(items: Array<{ question: string; answer: string }>): JsonLd | null {
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/** Serialize nodes as a single @graph JSON-LD string. */
export function jsonLdGraph(nodes: Array<JsonLd | null | undefined>): string {
  const graph = nodes.filter((node): node is JsonLd => Boolean(node));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}
