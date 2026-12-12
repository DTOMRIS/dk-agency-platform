'use client';

import { keepDialogFocus } from '@/lib/ui/dialog-focus';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { isListingPhoto } from '@/lib/listings/listing-photos';
import { canOptimizeImage } from '@/lib/images/optimizedHosts';
import { Check, Copy, MapPin, Share2, X } from 'lucide-react';
import LeadForm from '@/components/listings/LeadForm';
import ListingContactActions from '@/components/listings/ListingContactActions';
import { getCategoryById } from '@/lib/data/listingCategories';
import { getFieldsForType } from '@/lib/data/listingFieldConfig';
import type { MockListing } from '@/lib/data/mockListings';
import { useLocale, useTranslations } from 'next-intl';
import { AZ_NUMBER_LOCALE } from '@/lib/i18n/format';
import { LISTING_MODAL_TONES, type ListingTone } from '@/components/listings/listing-tones';

interface ListingModalProps {
  listing: MockListing | null;
  onClose: () => void;
  /** `v2` on the public /ilanlar showcase; `panel` (default) keeps the member-panel look. */
  tone?: ListingTone;
}

function formatPrice(listing: MockListing) {
  if (listing.priceLabel) return listing.priceLabel;
  return `${new Intl.NumberFormat(AZ_NUMBER_LOCALE).format(listing.price)} ${listing.currency}`;
}

function renderFieldValue(value: string | number | boolean | undefined, yes: string, no: string) {
  if (value === undefined || value === null || value === '') return '—';
  if (typeof value === 'boolean') {
    return value ? `✅ ${yes}` : `❌ ${no}`;
  }
  return String(value);
}

export default function ListingModal({ listing, onClose, tone = 'panel' }: ListingModalProps) {
  const t = useTranslations('listingsV2.detail');
  const tm = useTranslations('marketplace');
  const locale = useLocale();
  const modal = useRef<HTMLDialogElement>(null);
  const modalTitleId = useId();
  const contactFormId = `listing-modal-contact-${useId()}`;
  const ui = LISTING_MODAL_TONES[tone];
  const [activeImage, setActiveImage] = useState(0);
  const [toast, setToast] = useState('');
  const category = listing ? getCategoryById(listing.type) : null;

  useEffect(() => {
    if (!listing) return;
    const element = modal.current;
    const previousFocus = document.activeElement;
    element?.showModal();
    const timer = window.setTimeout(() => setActiveImage(0), 0);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      element?.close();
      document.body.style.overflow = previous;
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [listing]);

  const typeFields = useMemo(
    () => (listing ? getFieldsForType(listing.type) : []),
    [listing]
  );

  if (!listing) return null;

  const photos = listing.images?.filter(isListingPhoto) ?? [];
  const photo = photos[activeImage] ?? photos[0];
  const shareLink =
    typeof window === 'undefined'
      ? ''
      : `${window.location.origin}${locale === 'az' ? '' : `/${locale}`}/ilanlar/${encodeURIComponent(listing.slug || listing.trackingCode.toLowerCase())}`;

  const handleCopy = async () => {
    if (!shareLink || !navigator.clipboard) return;
    await navigator.clipboard.writeText(shareLink);
    setToast(t('linkCopied'));
    setTimeout(() => setToast(''), 2400);
  };

  const handleShareWhatsapp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${listing.title} — ${shareLink}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <dialog onKeyDown={keepDialogFocus} ref={modal} aria-labelledby={modalTitleId} onCancel={event => { event.preventDefault(); onClose(); }} className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none border-0 bg-transparent p-0 backdrop:bg-slate-950/70 md:p-6">
      <div className={ui.sheet}>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('close')}
          className="sticky right-0 top-0 z-20 ml-auto mr-4 mt-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-6 p-4 pb-44 md:grid-cols-[1.2fr_0.8fr] md:p-8 md:pb-44 lg:pb-8">
          <div className="space-y-5">
            {photo ? (
              <div className={ui.frame}>
                <div className="relative aspect-[16/10]">
                  <Image
                    src={photo.url}
                    unoptimized={!canOptimizeImage(photo.url)}
                    alt={photo.alt || listing.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                </div>
              </div>
            ) : (
              <p className="rounded-xl bg-[#F5F1E9] p-4 text-sm font-medium text-slate-700">{tm('noPhoto')}</p>
            )}

            {photos.length > 1 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {photos.map((image, index) => (
                  <button
                    type="button"
                    key={image.id}
                    onClick={() => setActiveImage(index)}
                    className={`relative overflow-hidden rounded-2xl border text-slate-900 ${activeImage === index ? ui.thumbActive : ui.thumb}`}
                  >
                    <div className="relative aspect-[4/3]">
                      <Image src={image.url} unoptimized={!canOptimizeImage(image.url)} alt={image.alt || listing.title} fill className="object-cover" sizes="160px" />
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className={ui.infoCard}>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${category?.badgeClass ?? 'bg-slate-100 text-slate-700'}`}>
                  {category?.label ?? listing.type}
                </span>
                <span className={ui.code}>
                  {listing.trackingCode}
                </span>
              </div>

              <h2 id={modalTitleId} className={ui.title}>{listing.title}</h2>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <MapPin className={ui.pin} />
                  {listing.city}{listing.district ? `, ${listing.district}` : ''}
                </span>
                <span className={ui.price}>{formatPrice(listing)}</span>
              </div>
              <p className="mt-5 text-sm leading-7 text-slate-600">{listing.description}</p>
            </div>

            <div className={ui.card}>
              <h3 className={ui.sectionTitle}>{t('details')}</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {typeFields.map((field) => (
                  <div key={field.key} className={ui.field}>
                    <div className={ui.fieldLabel}>{field.label}</div>
                    <div className={ui.fieldValue}>
                      {renderFieldValue(listing.typeSpecificData[field.key], t('yes'), t('no'))}
                      {field.suffix && listing.typeSpecificData[field.key] !== undefined && typeof listing.typeSpecificData[field.key] !== 'boolean'
                        ? ` ${field.suffix}`
                        : ''}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <ListingContactActions phone={listing.phone} trackingCode={listing.trackingCode} title={listing.title} formId={contactFormId} available={listing.status === 'showcase_ready'} />
            {listing.status === 'showcase_ready' && <LeadForm key={listing.trackingCode} trackingCode={listing.trackingCode} title={listing.title} tone={tone} formId={contactFormId} />}

            <div className={`${ui.card} shadow-sm`}>
              <h3 className={ui.sectionTitle}>{t('contact')}</h3>
              <div className="mt-4 space-y-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={ui.ghostButton}
                >
                  <Copy className="h-4 w-4" />
                  {t('copyLink')}
                </button>
                <button
                  type="button"
                  onClick={handleShareWhatsapp}
                  className={ui.ghostButton}
                >
                  <Share2 className="h-4 w-4" />
                  {t('share')}
                </button>
              </div>
              {toast ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                  <Check className="h-4 w-4" />
                  {toast}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
