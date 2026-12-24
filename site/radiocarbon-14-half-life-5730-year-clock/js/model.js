export function c14Pct(ageYr) {
  return 100 * Math.pow(0.5, Math.max(0, ageYr) / 5730);
}
export function ageFromPct(pct) {
  return -5730 * Math.log2(Math.max(1e-6, Math.min(100, pct)) / 100);
}
