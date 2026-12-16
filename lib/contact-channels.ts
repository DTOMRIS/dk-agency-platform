// Single source of truth for contact-channel destinations.
// Imported by the wa.me redirect route (app/api/leads/whatsapp) and the contact
// funnel (components/contact/ContactFunnel) so the number/handle live in one
// place and click tracking can record the real destination.
export const WHATSAPP_NUMBER = '994502566279';
// Owner's public channel «DkAgency Sektör Nabzı» (2026-10-08). The old handle 'dkagency'
// belongs to an unrelated channel — never link it.
export const TELEGRAM_HANDLE = 'dkagenc';
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_HANDLE}`;

/** WhatsApp lead link — always through the counting redirect (/api/leads/whatsapp), never wa.me directly. */
export function whatsappHref(text: string): string {
  return `/api/leads/whatsapp?text=${encodeURIComponent(text)}`;
}

/**
 * TASK-0591: `rel` for every link to the counting redirect. `nofollow` — crawlers should not follow it (and the
 * path is disallowed in robots.txt via `/api/`). No `noreferrer`: it is our own URL, and the route counts only
 * clicks that come from our pages; wa.me still gets only the origin (Referrer-Policy strict-origin-when-cross-origin).
 */
export const WHATSAPP_LINK_REL = 'nofollow noopener';
