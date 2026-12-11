import { and, eq, ne } from 'drizzle-orm';
import { NextRequest, NextResponse } from 'next/server';
import { db, dbAvailable } from '@/lib/db';
import { getPublicShowcaseListings } from '@/lib/db/listings-repository';
import { PUBLIC_API_CACHE_CONTROL } from '@/lib/cache/public-cache';
import { getAdminListings, getOwnerListings } from '@/lib/repositories/listingRepository';
import { listings } from '@/lib/db/schema';
import { createListing } from '@/lib/listings/create-listing';
import { getServerMemberSession } from '@/lib/members/server-session';
import { getAuthFromCookie } from '@/lib/auth/jwt';
import { generateTrackingCode } from '@/lib/utils/tracking';
import { isValidSector } from '@/lib/data/listingSectors';
import { requireApiAdmin } from '@/lib/api/guards';
import { readAttribution } from '@/lib/analytics/attribution-server';

const MAX_FREE_LISTINGS = 2;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get('scope');
  const type = searchParams.get('type');
  const sector = searchParams.get('sector');
  const city = searchParams.get('city');
  const status = searchParams.get('status');
  const query = searchParams.get('q');
  const showcase = searchParams.get('showcase') === 'true';
  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const limit = Number(searchParams.get('limit') || '20');
  const offset = Number(searchParams.get('offset') || '0');

  if (scope === 'admin') {
    // TASK-0524 (security): this branch returns every listing with owner name, phone, e-mail and review
    // notes — it had no auth check and answered anonymous requests on production. Admin only.
    const guard = await requireApiAdmin();
    if (!guard.ok) return guard.response;

    const result = await getAdminListings({
      status,
      query,
      limit,
      offset,
    });

    return NextResponse.json({
      success: true,
      data: result.items,
      total: result.total,
      stats: (result as { stats?: unknown }).stats,
      source: result.source,
    });
  }

  if (scope === 'owner') {
    const auth = await getAuthFromCookie();
    if (!auth) {
      return NextResponse.json({ success: false, error: 'Giriş tələb olunur.' }, { status: 401 });
    }
    const result = await getOwnerListings(auth.userId);
    return NextResponse.json({ success: true, data: result.items, source: result.source });
  }

  const locale = searchParams.get('locale') || 'az';

  // TASK-0570 (security): anonymous callers may only read the public showcase. Any other status
  // filter (`submitted`, `draft`, `rejected` …) used to return unapproved listings with the owner's
  // phone, e-mail, buyer leads and review notes to anyone. Admins use `scope=admin`, owners
  // `scope=owner`.
  if (status && status !== 'showcase_ready') {
    return NextResponse.json(
      { success: false, error: 'Bu status yalnız admin üçün açıqdır.' },
      { status: 403 }
    );
  }

  // TASK-0569: the anonymous showcase read is served from the public cache and may be cached by a
  // CDN for a short time. TASK-0570: the result carries no e-mail, leads or review notes.
  const toPrice = (value: string | null) => {
    const n = value ? Number(value) : NaN;
    return Number.isFinite(n) ? n : null;
  };
  const showcaseResults = await getPublicShowcaseListings(
    {
      type: type || null,
      sector: sector || null,
      city: city || null,
      showcase,
      minPrice: toPrice(minPrice),
      maxPrice: toPrice(maxPrice),
    },
    locale
  );
  return NextResponse.json(
    { success: true, data: showcaseResults, source: dbAvailable ? 'db' : 'mock' },
    { headers: { 'Cache-Control': PUBLIC_API_CACHE_CONTROL } }
  );
}

export async function POST(request: NextRequest) {
  const session = await getServerMemberSession();
  if (!session.loggedIn) {
    return NextResponse.json({ success: false, error: 'Giriş tələb olunur.' }, { status: 401 });
  }

  const auth = await getAuthFromCookie();
  const body = await request.json();
  const trackingCode = body?.trackingCode || generateTrackingCode();
  const isDraft = body?.status === 'draft';

  // Sector validation — required for new listings
  if (body.sector && !isValidSector(body.sector)) {
    return NextResponse.json(
      { success: false, error: `Yanlış sektor dəyəri: "${body.sector}". Düzgün sektor seçin.` },
      { status: 400 }
    );
  }

  if (!dbAvailable || !db) {
    return NextResponse.json(
      { success: false, error: 'Elan hazırda saxlanıla bilmir. Bir qədər sonra yenidən cəhd edin.' },
      { status: 503 }
    );
  }

  // Free listing limit: max 2 per non-admin user (until September 2026)
  const isAdmin = session.plan === 'admin';
  if (!isAdmin && auth?.userId) {
    const existingCount = await db
      .select({ id: listings.id })
      .from(listings)
      .where(and(eq(listings.ownerId, auth.userId), ne(listings.status, 'rejected')))
      .then((rows) => rows.length);

    if (existingCount >= MAX_FREE_LISTINGS) {
      return NextResponse.json(
        {
          success: false,
          error: `Pulsuz dövrdə maksimum ${MAX_FREE_LISTINGS} elan yerləşdirə bilərsiniz.`,
        },
        { status: 403 }
      );
    }
  }

  const listing = await createListing(
    {
      trackingCode,
      type: body.type,
      sector: body.sector || null,
      status: isAdmin && body.initialStatus ? body.initialStatus : 'submitted',
      isShowcase: isAdmin ? Boolean(body.isShowcase) : false,
      isFeatured: isAdmin ? Boolean(body.isFeatured) : false,
      ownerId: auth?.userId ?? null,
      slug: body.slug || null,
      title: body.title,
      description: body.description,
      price: body.price ? Number(body.price) : null,
      priceLabel: body.priceLabel || null,
      currency: body.currency || 'AZN',
      city: body.city,
      district: body.district || null,
      ownerName: body.ownerName || session.name,
      phone: body.phone,
      email: body.email || session.email,
      contactName: body.contactName || null,
      contactPhone: body.contactPhone || null,
      contactEmail: body.contactEmail || null,
      typeSpecificData: body.typeSpecificData || {},
      equipment: Array.isArray(body.equipment) ? body.equipment : [],
      aiAnalysis: null,
    },
    { images: Array.isArray(body.images) ? body.images : [], attribution: readAttribution(request) }
  );

  // Send confirmation email to submitter (fire-and-forget)
  const submitterEmail = body.email || session.email;
  if (submitterEmail) {
    import('@/lib/email/templates')
      .then(({ emailTemplates, sendEmail }) => {
        sendEmail(
          submitterEmail,
          emailTemplates.listingSubmitted(trackingCode, body.ownerName || session.name || 'Üzv')
        ).catch((err) => console.error('[email] Listing submitted mail failed:', err));
      })
      .catch((err) => console.error('[email] Listing submitted import failed:', err));
  }

  return NextResponse.json({ success: true, source: 'db', data: listing }, { status: 201 });
}
