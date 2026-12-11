import { and, eq, isNull } from 'drizzle-orm';
import { NextRequest, NextResponse, after } from 'next/server';
import { db, dbAvailable } from '@/lib/db';
import { listingLeads, listings, users } from '@/lib/db/schema';
import { getServerMemberSession } from '@/lib/members/server-session';
import { getListingLeadsByListingId } from '@/lib/repositories/listingRepository';
import { attributionLine } from '@/lib/analytics/attribution';
import { readAttribution, recordLeadSource } from '@/lib/analytics/attribution-server';
import { listingEnquirySchema } from '@/lib/listings/enquiry-schema';
import { notifyListingPublisher } from '@/lib/listings/enquiry-notification';
import { emailTemplates, sendEmail } from '@/lib/email/templates';
import { contactNotificationPreview } from '@/lib/contact/capture';
import { checkRateLimit, getClientIp, rateLimitExceeded, RATE_LIMITS } from '@/lib/utils/rate-limit';
import { leadButtons, notifyOwner } from '@/lib/telegram/notify-owner';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getServerMemberSession();
  if (!session.loggedIn || session.plan !== 'admin') {
    return NextResponse.json({ success: false, error: 'Admin girisi teleb olunur.' }, { status: 403 });
  }

  const { id } = await params;
  const data = await getListingLeadsByListingId(Number(id));
  return NextResponse.json({ success: true, data });
}

/** public-ok: bounded, rate-limited public enquiries for published listings only. */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const parsed = listingEnquirySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: 'invalid_fields' }, { status: 400 });
  }
  const body = parsed.data;
  const limit = checkRateLimit(`listing-enquiry:${getClientIp(request)}`, RATE_LIMITS.leadMessage);
  if (!limit.success) return rateLimitExceeded(limit, body.locale);

  if (!dbAvailable || !db) {
    return NextResponse.json({ success: false, error: 'unavailable' }, { status: 503 });
  }
  const { id } = await params;
  if (!id || id.length > 80) return NextResponse.json({ success: false, error: 'not_found' }, { status: 404 });

  try {
    const numericId = /^\d+$/.test(id) ? Number(id) : null;
    const [listing] = await db.select({
      id: listings.id, status: listings.status, isShowcase: listings.isShowcase,
      title: listings.title, trackingCode: listings.trackingCode,
      ownerEmail: users.email, ownerName: users.name,
    }).from(listings)
      .leftJoin(users, and(eq(users.id, listings.ownerId), isNull(users.deletedAt)))
      .where(and(numericId === null ? eq(listings.trackingCode, id) : eq(listings.id, numericId), isNull(listings.deletedAt)));
    if (!listing || listing.status !== 'showcase_ready' || !listing.isShowcase) {
      return NextResponse.json({ success: false, error: 'not_available' }, { status: 404 });
    }
    const [inserted] = await db.insert(listingLeads).values({
      listingId: listing.id, name: body.name, phone: body.phone,
      email: body.email || null, message: body.message, status: 'new',
    }).returning({ id: listingLeads.id });
    if (!inserted) throw new Error('Enquiry insert returned no record');

    const leadAttr = readAttribution(request);
    after(async () => {
      const jobs: Promise<unknown>[] = [
        recordLeadSource(leadAttr, 'listing_lead', `/ilanlar/${listing.trackingCode}`),
        notifyOwner({
          title: '🔔 Yeni elan müraciəti',
          lines: contactNotificationPreview([
            `Elan: ${listing.title}`, `Kod: ${listing.trackingCode}`, `Ad: ${body.name}`,
            `Telefon: ${body.phone}`, body.email ? `E-poçt: ${body.email}` : null,
            `Mesaj: ${body.message}`, attributionLine(leadAttr),
          ]),
          buttons: leadButtons(body.phone, `/dashboard/ilanlar/${listing.id}`),
        }),
        sendEmail(process.env.ADMIN_EMAIL || 'info@dkagency.com.tr',
          emailTemplates.listingLeadAdmin(listing.trackingCode, listing.title, body.name, body.phone!, body.message),
          'listing_enquiry_admin'),
      ];
      if (listing.ownerEmail) jobs.push(notifyListingPublisher({
        recipient: listing.ownerEmail, ownerName: listing.ownerName || '', listingId: listing.id,
        listingTitle: listing.title, name: body.name, message: body.message,
      }));
      const outcomes = await Promise.allSettled(jobs);
      for (const outcome of outcomes) if (outcome.status === 'rejected') console.error('[listing-enquiry] Notification task failed');
    });
    // This confirms the database record only; SMTP/WhatsApp delivery is never claimed.
    return NextResponse.json({ success: true, source: 'db', id: inserted.id }, { status: 201 });
  } catch {
    console.error('[listing-enquiry] Could not save enquiry');
    return NextResponse.json({ success: false, error: 'unavailable' }, { status: 503 });
  }
}
