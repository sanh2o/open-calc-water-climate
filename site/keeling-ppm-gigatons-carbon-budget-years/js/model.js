export const GT_CO2_PER_PPM_AIR = 7.82;
export function yearsRemaining(budgetGt, annualGt = 40) {
  return Math.max(0, budgetGt) / Math.max(0.1, annualGt);
}
export function observedPpmRisePerYear(annualGt = 40, airborneFrac = 0.45) {
  return (Math.max(0, annualGt) * airborneFrac) / GT_CO2_PER_PPM_AIR;
}
export function impliedWarmingC(cumGt, tcrePer1000Gt = 0.45) {
  return (Math.max(0, cumGt) / 1000) * tcrePer1000Gt;
}
