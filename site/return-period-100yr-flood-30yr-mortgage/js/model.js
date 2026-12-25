export function probAtLeastOne(returnYr, horizonYr) {
  const p = 1 / Math.max(1, returnYr);
  return 1 - Math.pow(1 - p, horizonYr);
}
export function yearsForProb(returnYr, targetProb) {
  const p = 1 / Math.max(1, returnYr);
  return Math.log(1 - targetProb) / Math.log(1 - p);
}
