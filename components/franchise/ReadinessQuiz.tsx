'use client';

import FranchiseQuiz, { type QuizConfig } from './FranchiseQuiz';
import { QUESTION_COUNT, QUESTION_SCORES, getVerdict, getWeakestIndex } from '@/lib/data/franchiseReadiness';

const config = {
  namespace: 'franchiseReadiness',
  questionCount: QUESTION_COUNT,
  scoreOptions: QUESTION_SCORES,
  storageKey: 'dk-franchise-readiness',
  toolSource: 'readiness_test',
  aiReportPath: '/api/franchise/readiness-report',
  reportType: 'FranchiseReadinessReport',
  getVerdict: (avg) => getVerdict(avg),
  getWeakestIndex: (scores) => getWeakestIndex(scores),
  franchbookCtaIndex: 5,
} satisfies QuizConfig;

export default function ReadinessQuiz({ startImmediately = false }: { startImmediately?: boolean }) {
  return <FranchiseQuiz config={{ ...config, startImmediately }} />;
}
