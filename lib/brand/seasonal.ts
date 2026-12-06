/** TASK-0555: one fixed campaign, boundaries explicitly in Baku (UTC+4). */
export const LOGO_START = Date.parse('2026-11-04T00:00:00+04:00');
export const BANNER_START = Date.parse('2026-11-05T00:00:00+04:00');
export const FLAG_START = Date.parse('2026-11-09T00:00:00+04:00');
export const CAMPAIGN_END = Date.parse('2026-11-10T00:00:00+04:00');
export function holidayPhase(now: number) {
  return now < BANNER_START || now >= CAMPAIGN_END ? null : now >= FLAG_START ? 'flag' : 'victory';
}
function victoryLogo(now: number) { return now >= LOGO_START && now < CAMPAIGN_END; }
/** TASK-0578: seasonal logo file stem (no extension), or null for the everyday logo. */
export function seasonalLogoStem(now: number): string | null {
  if (victoryLogo(now)) return '/images/dk-victory-2026';
  if (isSnowSeason(now)) return '/images/dk-newyear-2027'; // owner 2026-12-06: New Year logo while it snows
  return null;
}
export function seasonalLogo(now: number) { return seasonalLogoStem(now) !== null; }
export function brandLogoPath(now = Date.now()) {
  const stem = seasonalLogoStem(now);
  return stem ? `${stem}.png` : '/images/logo-mobil.png';
}

/** TASK-0578: winter snow on public pages, 28 Nov – 7 Jan every year, boundaries in Baku (UTC+4). */
export function isSnowSeason(now: number) {
  const baku = new Date(now + 4 * 3600_000);
  const month = baku.getUTCMonth();
  const day = baku.getUTCDate();
  return (month === 10 && day >= 28) || month === 11 || (month === 0 && day <= 7);
}
