export function compute({ daysAfter = 5, pExp = 1.1, kScale = 100 } = {}) {
  const t = Math.max(0.1, Number(daysAfter) || 5);
  const p = Math.max(0.8, Math.min(1.5, Number(pExp) || 1.1));
  const K = Math.max(10, Number(kScale) || 100);
  const c = 0.5; // days
  const ratePerDay = K / Math.pow(t + c, p);
  // Exact integral from 0 to t
  const cumCount = Math.abs(p - 1) < 1e-6
    ? K * Math.log((t + c) / c)
    : (K / (1 - p)) * (Math.pow(t + c, 1 - p) - Math.pow(c, 1 - p));
  return { ratePerDay, cumCount, day0Rate: K / Math.pow(c, p), pctOfDay0: (ratePerDay / (K / Math.pow(c, p))) * 100 };
}
