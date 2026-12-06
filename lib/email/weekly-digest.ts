/**
 * TASK-0576: body of the weekly e-mail bulletin (sent by /api/cron/weekly-digest, Monday 10:00 Baku).
 * The subscribe box (TASK-0575) promises «the week's most important news», so the bulletin carries the week's
 * top approved news (by relevance) next to the new blog posts. Titles and summaries come from the DB and are
 * HTML-escaped. Nothing new in a week → no e-mail (`hasContent` false).
 */
import { BASE_URL } from './templates';

export interface DigestItem {
  slug: string;
  title: string;
  summary: string | null;
}

export function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function clip(text: string, max = 220): string {
  const t = text.replace(/\s+/g, ' ').trim();
  return t.length > max ? `${t.slice(0, t.lastIndexOf(' ', max) > 0 ? t.lastIndexOf(' ', max) : max)}…` : t;
}

function rows(items: DigestItem[], path: string): string {
  return items.map((item) => `
    <tr>
      <td style="padding:14px 0;border-bottom:1px solid #F1F5F9;">
        <a href="${BASE_URL}${path}/${encodeURIComponent(item.slug)}"
           style="color:#0F172A;font-size:16px;font-weight:700;text-decoration:none;line-height:1.4;">${escapeHtml(item.title)}</a>
        ${item.summary ? `<p style="margin:4px 0 0;color:#475569;font-size:14px;line-height:1.6;">${escapeHtml(clip(item.summary))}</p>` : ''}
      </td>
    </tr>`).join('');
}

function section(title: string, items: DigestItem[], path: string): string {
  if (!items.length) return '';
  return `<h2 style="color:#0F172A;font-size:20px;font-weight:800;margin:0 0 8px;">${title}</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">${rows(items, path)}</table>`;
}

const CTA = 'display:inline-block;background:#BE2F47;color:#ffffff;padding:12px 26px;border-radius:9999px;text-decoration:none;font-weight:700;font-size:14px;';

export function buildWeeklyDigest(news: DigestItem[], posts: DigestItem[]): { hasContent: boolean; html: string } {
  const hasContent = news.length > 0 || posts.length > 0;
  const html = `${section('Həftənin vacib xəbərləri', news, '/haberler')}
    ${section('Bloqda yeni', posts, '/blog')}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center" style="padding:0 0 8px;">
        <a href="${BASE_URL}/haberler" style="${CTA}">Bütün xəbərlər →</a>
      </td></tr>
      <tr><td align="center" style="padding:12px 0 0;color:#475569;font-size:13px;">
        Gündəlik xəbərlər Telegram kanalımızda: <a href="https://t.me/dkagenc" style="color:#BE2F47;">t.me/dkagenc</a>
      </td></tr>
    </table>`;
  return { hasContent, html };
}
