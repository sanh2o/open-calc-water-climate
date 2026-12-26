export function annualHarvestLiters(roofM2, rainMmYr, runoffCoeff = 0.85) {
  return Math.max(0, roofM2) * Math.max(0, rainMmYr) * Math.max(0, runoffCoeff);
}
export function householdDaysCovered(liters, ppl = 4, lPerPersonDay = 100) {
  return liters / Math.max(1, ppl * lPerPersonDay);
}
