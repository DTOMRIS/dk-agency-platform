import { getTranslations } from 'next-intl/server';
import { escapeEmailHtml } from '@/lib/email/content';
import { sendEmail } from '@/lib/email/templates';

interface EnquiryNotification {
  recipient: string;
  ownerName: string;
  listingId: number;
  listingTitle: string;
  name: string;
  message: string;
}

/** Transactional alert goes to the owning account, never an arbitrary address in a listing. */
export async function notifyListingPublisher(input: EnquiryNotification) {
  const t = await getTranslations({ locale: 'az', namespace: 'listingNotification' });
  const url = `https://dkagency.com.tr/b2b-panel/teklifler?listing=${input.listingId}`;
  const html = `<!doctype html><html lang="az"><body style="margin:0;background:#F6F1E9;font-family:Arial,sans-serif;color:#0F172A"><main style="max-width:560px;margin:24px auto;background:white;border:1px solid #E4DCCD;border-radius:20px;padding:28px"><p style="font-weight:700">DK Agency</p><h1 style="font-size:24px">${escapeEmailHtml(t('title'))}</h1><p>${escapeEmailHtml(t('greeting', { name: input.ownerName }))}</p><p>${escapeEmailHtml(input.listingTitle)}</p><p><strong>${escapeEmailHtml(input.name)}</strong></p><p style="white-space:pre-wrap;overflow-wrap:anywhere">${escapeEmailHtml(input.message)}</p><p><a href="${url}" style="display:inline-block;border:1px solid #0F172A;border-radius:24px;padding:12px 20px;color:#0F172A;font-weight:700">${escapeEmailHtml(t('open'))}</a></p><p style="font-size:13px;color:#475569">${escapeEmailHtml(t('note'))}</p></main></body></html>`;
  const result = await sendEmail(input.recipient, { subject: t('subject'), html }, 'listing_enquiry_owner');
  if (!result.success) console.error('[listing-enquiry] Publisher email failed');
  return result;
}
