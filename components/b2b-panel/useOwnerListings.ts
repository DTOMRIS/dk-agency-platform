'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** GET /api/listings?scope=owner cavabının bu səhifələrə lazım olan hissəsi (mapDbListing). */
export interface OwnerLead {
  name: string;
  phone: string;
  email: string;
  message: string;
  status: 'new' | 'contacted';
  createdAt: string;
}

export interface OwnerListing {
  id: number;
  slug: string;
  title: string;
  status: string;
  rejectedReason?: string | null;
  leads?: OwnerLead[];
  createdAt: string;
  updatedAt?: string;
  publishedAt?: string;
}

/**
 * Üzvün öz elanları (təkliflər və elan statusu bunun içindədir).
 * Demo/mock data is never shown as member inquiries. Failed refreshes retain the last real
 * response and expose a retry state; initial failure leaves the list empty.
 */
export function useOwnerListings() {
  const [listings, setListings] = useState<OwnerListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const active = useRef(false);
  const pending = useRef<AbortController | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    if (!active.current) return;
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setRefreshing(true);
    try {
      const response = await fetch('/api/listings?scope=owner', { cache: 'no-store', signal: controller.signal });
      if (!response.ok) throw new Error('load failed');
      const data = await response.json() as { data?: OwnerListing[]; source?: string };
      if (!active.current || controller.signal.aborted) return;
      if (data.source !== 'db' || !Array.isArray(data.data)) throw new Error('unavailable');
      setListings(data.data);
      setFailed(false);
    } catch {
      if (active.current && !controller.signal.aborted) setFailed(true);
    } finally {
      if (active.current && !controller.signal.aborted) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    active.current = true;
    void refresh();
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh(); };
    document.addEventListener('visibilitychange', onVisible);
    const timer = window.setInterval(onVisible, 60_000);
    return () => {
      active.current = false;
      pending.current?.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [refresh]);

  return { listings, loading, failed, refreshing, refresh };
}

/** dd.mm.yyyy — `toLocaleDateString('az-AZ')` Chromium-da «2026 M10 7» verir, ona görə əl ilə. */
export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

/** Timestamp in the platform's deterministic day.month.year, 24-hour format. */
export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return `${formatDate(iso)} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
