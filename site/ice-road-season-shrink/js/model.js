export function linearTrend(obs) {
  const n = obs.length;
  const mx = obs.reduce((a, r) => a + r.year, 0) / n;
  const my = obs.reduce((a, r) => a + r.days, 0) / n;
  let num = 0, den = 0;
  for (const r of obs) { num += (r.year - mx) * (r.days - my); den += (r.year - mx) ** 2; }
  const slope = num / den; // days / yr
  const intercept = my - slope * mx;
  return { slope, intercept, daysPerDecade: slope * 10 };
}
export function crossingYear(obs, minViableDays = 40, { accelMult = 1.0 } = {}) {
  const t = linearTrend(obs);
  const effSlope = t.slope * accelMult;
  const last = obs[obs.length - 1];
  const yrsLeft = (last.days - minViableDays) / Math.max(0.05, -effSlope);
  return { ...t, effSlope, lastYear: last.year, lastDays: last.days, viableCrossingYear: Math.round(last.year + yrsLeft), yrsLeft };
}
