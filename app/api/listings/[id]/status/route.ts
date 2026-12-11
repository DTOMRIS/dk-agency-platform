import { NextRequest, NextResponse, after } from 'next/server';
import { requireApiAdmin } from '@/lib/api/guards';
import { updateListingStatus } from '@/lib/repositories/listingRepository';
import { notifyListingStatus } from '@/lib/listings/status-notification';
import { LISTING_STATUSES, type ListingWorkflowStatus } from '@/lib/utils/listingStatus';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const guard = await requireApiAdmin();
  if (!guard.ok) return guard.response;
  const { id } = await params;
  const listingId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(listingId) || listingId <= 0) {
    return NextResponse.json({ success: false, error: 'Invalid listing id' }, { status: 400 });
  }
  let body: unknown;
  try { body = await request.json(); } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: 'Invalid input' }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  if (typeof input.status !== 'string' || !Object.hasOwn(LISTING_STATUSES, input.status)
    || (input.isShowcase !== undefined && typeof input.isShowcase !== 'boolean')
    || (input.isFeatured !== undefined && typeof input.isFeatured !== 'boolean')
    || (input.rejectedReason != null && typeof input.rejectedReason !== 'string')) {
    return NextResponse.json({ success: false, error: 'Invalid input' }, { status: 400 });
  }
  const status = input.status as ListingWorkflowStatus;
  const result = await updateListingStatus(listingId, {
    status,
    isShowcase: input.isShowcase as boolean | undefined,
    isFeatured: input.isFeatured as boolean | undefined,
    rejectedReason: typeof input.rejectedReason === 'string' ? input.rejectedReason.trim().slice(0, 5000) : null,
  });
  if (!result.success) {
    const httpStatus = result.error === 'not_found' ? 404 : result.error === 'unavailable' ? 503
      : result.error === 'conflict' ? 409 : 400;
    return NextResponse.json({ success: false, error: result.error }, { status: httpStatus });
  }
  if (result.changed) after(() => notifyListingStatus(listingId, status));
  return NextResponse.json({ success: true, source: result.source });
}
