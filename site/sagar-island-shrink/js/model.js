export function erosionTrend(obs) {
  const n = obs.length;
  const mx = obs.reduce((a, r) => a + r.year, 0) / n;
  const my = obs.reduce((a, r) => a + r.area_km2, 0) / n;
  let num = 0, den = 0;
  for (const r of obs) { num += (r.year - mx) * (r.area_km2 - my); den += (r.year - mx) ** 2; }
  const km2PerYr = num / den; // negative = loss
  const haPerYr = km2PerYr * 100;
  const totalLostKm2 = obs[0].area_km2 - obs[n - 1].area_km2;
  const totalLostPct = (totalLostKm2 / obs[0].area_km2) * 100;
  return { km2PerYr, haPerYr, totalLostKm2, totalLostPct };
}
export function projectArea(obs, targetYear, { accelMult = 1.0 } = {}) {
  const t = erosionTrend(obs);
  const last = obs[obs.length - 1];
  const dt = Math.max(0, targetYear - last.year);
  const area = Math.max(0, last.area_km2 + t.km2PerYr * accelMult * dt);
  return { ...t, targetYear, area, lostSince2025: last.area_km2 - area };
}
