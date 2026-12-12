import { redirect } from 'next/navigation';
/** Retain old standalone-page bookmarks after the App Router migration. */
export function GET() { redirect('/tanitim'); }
