import assert from 'node:assert/strict';
import { parseQuizProgress } from '../lib/franchise/quiz-progress';
const scores = [25, 50, 75, 100];
const valid = { step: 2, answers: [100, 75, null, null] };
assert.deepEqual(parseQuizProgress(JSON.stringify(valid), 4, scores), valid);
for (const raw of [null, '{', 'null', '[]', '{}', JSON.stringify({ ...valid, step: 4 }), JSON.stringify({ ...valid, step: -1 }), JSON.stringify({ ...valid, step: 1.5 }), JSON.stringify({ ...valid, answers: [100] }), JSON.stringify({ ...valid, answers: [100, null, null, null] }), JSON.stringify({ ...valid, answers: [100, 999, null, null] }), JSON.stringify({ ...valid, answers: ['100', 75, null, null] })]) {
  assert.equal(parseQuizProgress(raw, 4, scores), null, `Invalid progress ${raw}`);
}
assert.deepEqual(parseQuizProgress(JSON.stringify({ step: 0, answers: [0, null] }), 2, [0, 50, 100]), { step: 0, answers: [0, null] });
assert.equal(parseQuizProgress(JSON.stringify({ step: 0, answers: [NaN] }), 1, scores)?.answers[0], null);
process.stdout.write('Quiz progress validation passed\n');
