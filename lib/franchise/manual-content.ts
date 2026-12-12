import { FRANCHBOOK_OUTLINE, type FranchbookContent } from '@/lib/data/franchbookOutline';
/** Defensive response guard: a partial/malformed AI response is not an editable manual. */
export function isManualContent(value: unknown): value is FranchbookContent {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const content = value as Record<string, unknown>;
  return FRANCHBOOK_OUTLINE.every(({ key }) => {
    const entry = content[key];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return false;
    const section = entry as Record<string, unknown>;
    return typeof section.purpose === 'string' && !!section.purpose.trim() && typeof section.template === 'string' && !!section.template.trim()
      && [section.procedure, section.controls].every(lines => Array.isArray(lines) && lines.length > 0 && lines.every(line => typeof line === 'string' && !!line.trim()));
  });
}
