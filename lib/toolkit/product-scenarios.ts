/** Shared arithmetic for the actual calculators and their illustrative product previews. */
export function pnlScenario(revenue: number, variableCost: number, fixedCost: number, salesGrowth: number, foodCut: number, fixedCut: number) {
  const sales = revenue * (1 + salesGrowth / 100);
  const variable = variableCost * (1 + salesGrowth / 100) * (1 - foodCut / 100);
  const fixed = fixedCost * (1 - fixedCut / 100);
  const net = sales - variable - fixed;
  return { sales, variable, fixed, net, delta: net - (revenue - variableCost - fixedCost) };
}
export function deliveryContribution(orderValue: number, commission: number, foodCostPct: number, packaging: number, labor: number) {
  const foodCost = orderValue * foodCostPct / 100;
  return { foodCost, net: orderValue - commission - foodCost - packaging - labor };
}
