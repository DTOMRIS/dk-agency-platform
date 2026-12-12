type Field = { name: string; type: 'text' | 'textarea'; required?: boolean; minLength?: number; maxLength?: number };
type Step = { fields: Field[] };
export function wizardFieldComplete(value: string | undefined, field: Field) {
  return !field.required || (value?.trim().length ?? 0) >= (field.minLength ?? (field.type === 'textarea' ? 10 : 2));
}
/** Resume only a valid incomplete wizard; corrupt storage cannot skip required fields. */
export function parseWizardProgress(raw: string | null, steps: Step[]): { step: number; values: Record<string, string> } | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const record = value as Record<string, unknown>;
    if (typeof record.step !== 'number' || !Number.isInteger(record.step) || record.step < 0 || record.step >= steps.length) return null;
    if (!record.values || typeof record.values !== 'object' || Array.isArray(record.values)) return null;
    const source = record.values as Record<string, unknown>;
    const values: Record<string, string> = {};
    for (const field of steps.flatMap(step => step.fields)) {
      if (source[field.name] === undefined) continue;
      const text = source[field.name];
      if (typeof text !== 'string' || text.length > (field.maxLength ?? 10000)) return null;
      values[field.name] = text;
    }
    const firstIncomplete = steps.slice(0, record.step).findIndex(step => step.fields.some(field => !wizardFieldComplete(values[field.name], field)));
    return { step: firstIncomplete < 0 ? record.step : firstIncomplete, values };
  } catch { return null; }
}
