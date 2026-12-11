/** User declarations are decision support, never document verification or valuation. */
export const DEViR_CHECKS = ['lease', 'exhaust', 'neighbors', 'power', 'aqta', 'records'] as const;
export type DevirCheck = typeof DEViR_CHECKS[number];
export type EvidenceStatus = 'unknown' | 'verified' | 'problem';
export const DEViR_COSTS = ['price', 'repair', 'deposit', 'capital', 'newOpening'] as const;
export type DevirCost = typeof DEViR_COSTS[number];
export type DevirCosts = Record<DevirCost, string>;
export function assessDevir(statuses: Record<DevirCheck, EvidenceStatus>, costs: DevirCosts) {
  const problems = DEViR_CHECKS.filter(key => statuses[key] === 'problem');
  const unknown = DEViR_CHECKS.filter(key => statuses[key] !== 'verified' && statuses[key] !== 'problem');
  const complete = DEViR_COSTS.every(key => costs[key].trim() !== '' && Number.isFinite(Number(costs[key])) && Number(costs[key]) >= 0 && Number(costs[key]) <= 1e12);
  const total = complete ? Number(costs.price) + Number(costs.repair) + Number(costs.deposit) + Number(costs.capital) : null;
  return {
    verdict: problems.length ? 'stop' : unknown.length ? 'investigate' : 'review',
    problems, unknown, total,
    difference: total === null ? null : Number(costs.newOpening) - total,
  };
}
