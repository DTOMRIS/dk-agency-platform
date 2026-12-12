export type QuizProgress = { step: number; answers: (number | null)[] };

/** Only resume a real, incomplete quiz. Malformed storage must not skip questions. */
export function parseQuizProgress(raw: string | null, questionCount: number, scores: readonly number[]): QuizProgress | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const data = parsed as Record<string, unknown>;
    const step = data.step;
    const answers = data.answers;
    if (typeof step !== 'number' || !Number.isInteger(step) || step < 0 || step >= questionCount) return null;
    if (!Array.isArray(answers) || answers.length !== questionCount) return null;
    if (!answers.every(value => value === null || (typeof value === 'number' && scores.includes(value)))) return null;
    if (answers.slice(0, step).some(value => value === null)) return null;
    return { step, answers: answers as (number | null)[] };
  } catch {
    return null;
  }
}
