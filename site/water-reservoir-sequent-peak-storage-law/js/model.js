// Illustrative seasonal monsoon inflow (sum=1200, mean=100/mo, 4 wet months + 8 dry months)
export const MONSOON_INFLOW = [20, 15, 10, 10, 15, 150, 320, 340, 200, 65, 35, 20];
export function sequentPeakStorage(inflows, monthlyDemand) {
  let deficit = 0, maxDef = 0;
  // Run 2 identical cycles to capture wrap-around dry season cleanly
  const seq = inflows.concat(inflows);
  for (const inf of seq) {
    deficit = Math.max(0, deficit + monthlyDemand - inf);
    if (deficit > maxDef) maxDef = deficit;
  }
  return maxDef;
}
export function deficitSeries(inflows, monthlyDemand) {
  let deficit = 0;
  return inflows.map((inf) => {
    deficit = Math.max(0, deficit + monthlyDemand - inf);
    return deficit;
  });
}
