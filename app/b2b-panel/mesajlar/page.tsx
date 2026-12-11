import { redirect } from 'next/navigation';
import { getLocale } from 'next-intl/server';

/** One functional enquiry inbox replaces the old empty messaging mock. */
export default async function MessagesPage() {
  const locale = await getLocale();
  redirect(`${locale === 'az' ? '' : `/${locale}`}/b2b-panel/teklifler`);
}
