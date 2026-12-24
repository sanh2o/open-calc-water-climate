export function kardashevK(powerWatts) {
  return (Math.log10(Math.max(1e6, powerWatts)) - 6) / 10;
}
export function yearsToTarget(nowWatts, targetWatts, growthPct = 2.0) {
  if (targetWatts <= nowWatts) return 0;
  return Math.log(targetWatts / Math.max(1e6, nowWatts)) / Math.log(1 + Math.max(0.001, growthPct / 100));
}
