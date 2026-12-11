import { and, eq, isNull } from 'drizzle-orm';
import { db } from '@/lib/db';
import { listings, users } from '@/lib/db/schema';
import { BASE_URL, emailTemplates, sendEmail } from '@/lib/email/templates';
import { escapeEmailHtml, htmlToPlainText } from '@/lib/email/content';
import type { ListingWorkflowStatus } from '@/lib/utils/listingStatus';

/** Shared by admin single/batch decisions and Telegram. Call only after a committed transition. */
export async function notifyListingStatus(id: number, status: ListingWorkflowStatus) {
  if (!db || (status !== 'showcase_ready' && status !== 'rejected')) return;
  try {
    const [row] = await db.select({ email: users.email, name: users.name, title: listings.title,
      trackingCode: listings.trackingCode, rejectedReason: listings.rejectedReason })
      .from(listings).innerJoin(users, eq(listings.ownerId, users.id))
      .where(and(eq(listings.id, id), isNull(users.deletedAt)));
    if (!row?.email) return;
    const { template, html } = buildListingStatusEmail(id, status, row);
    const delivery = await sendEmail(row.email, { ...template, html, text: htmlToPlainText(html) },
      status === 'showcase_ready' ? 'listing_approved' : 'listing_rejected');
    if (!delivery.success) console.error('[listing-status] Publisher notification delivery failed');
  } catch (error) {
    // Notification failure must not misreport an already committed DB decision as a failed decision.
    console.error('[listing-status] Publisher notification failed', error instanceof Error ? error.name : 'UnknownError');
  }
}


export function buildListingStatusEmail(id: number, status: 'showcase_ready' | 'rejected', row: {
  trackingCode: string | null; title: string | null; name: string; rejectedReason: string | null;
}) {
  // Existing templates escape the name, title and rejection reason. Tracking codes are also untrusted.
  const code = escapeEmailHtml(row.trackingCode || String(id));
  const template = status === 'showcase_ready'
    ? emailTemplates.listingApproved(code, row.title || 'Elan', row.name)
    : emailTemplates.listingRejected(code, row.rejectedReason || 'Səbəb qeyd edilməyib.', row.name);
  const link = `${BASE_URL}/b2b-panel/ilanlarim/${id}`;
  const action = `<p><a href="${escapeEmailHtml(link)}" style="color:#9f1239">Elanı hesabınızda açın</a></p>`;
  const html = template.html.replace('</body>', `${action}</body>`);
  return { template, html };
}
