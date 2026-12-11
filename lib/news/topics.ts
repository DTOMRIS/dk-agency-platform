/** Editorial topic over the existing approved categories, never a new database category. */
export type NewsTopicKey = 'all' | 'franchise';
export function normalizeNewsTopic(value: unknown): NewsTopicKey {
  return value === 'franchise' ? 'franchise' : 'all';
}

// Shared by PostgreSQL's case-insensitive regex and deterministic tests. Do not treat
// generic "chain", "network" or "expansion" stories as franchise news by themselves.
export const FRANCHISE_NEWS_PATTERN = '(^|[^a-zà-žа-яёə])(franchis[a-zà-žа-яёə]*|françayz[a-zà-žа-яёə]*|francayz[a-zà-žа-яёə]*|franchayz[a-zà-žа-яёə]*|франшиз[а-яё]*|франчайз[а-яё]*)([^a-zà-žа-яёə]|$)';
export function isFranchiseNewsText(text: string): boolean {
  return new RegExp(FRANCHISE_NEWS_PATTERN, 'i').test(text);
}
