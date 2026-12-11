import { NextRequest, NextResponse, after } from 'next/server';
import { getServerMemberSession } from '@/lib/members/server-session';
import { LISTING_STATUSES, type ListingWorkflowStatus } from '@/lib/utils/listingStatus';
import { db, dbAvailable } from '@/lib/db';
import { setListingsStatus } from '@/lib/listings/set-status';

export async function PATCH(request: NextRequest) {
  const session = await getServerMemberSession();
  if (!session.loggedIn || session.plan !== 'admin') {
    return NextResponse.json({ success: false, error: 'Admin girişi tələb olunur.' }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: 'invalid_body' }, { status: 400 });
  }
  const ids: number[] = body.ids;
  const targetStatus: ListingWorkflowStatus = body.status;
  const rejectedReason: string | undefined = body.rejectedReason;

  if (!Array.isArray(ids) || ids.length === 0 || ids.some(id => !Number.isSafeInteger(id) || id <= 0) || typeof targetStatus !== 'string' || !Object.hasOwn(LISTING_STATUSES, targetStatus)
    || (rejectedReason !== undefined && (typeof rejectedReason !== 'string' || rejectedReason.length > 5000))) {
    return NextResponse.json({ success: false, error: 'ids və status tələb olunur.' }, { status: 400 });
  }

  if (ids.length > 50) {
    return NextResponse.json({ success: false, error: 'Maksimum 50 elan seçilə bilər.' }, { status: 400 });
  }

  if (!dbAvailable || !db) {
    return NextResponse.json({ success: false, error: 'unavailable' }, { status: 503 });
  }

  const results = await setListingsStatus(ids, targetStatus, rejectedReason, { defer: after });

  return NextResponse.json({ success: true, source: 'db', ...results });
}
