export function compute({ normalMpa = 100, poreMpa = 37, mu = 0.6 } = {}) {
  const sn = Math.max(10, Number(normalMpa) || 100);
  const pp = Math.max(0, Math.min(sn - 1, Number(poreMpa) || 0));
  const f = Math.max(0.15, Math.min(0.9, Number(mu) || 0.6));
  const effNormalMpa = sn - pp;
  const slipThreshMpa = f * effNormalMpa;
  const dryStrengthMpa = f * sn;
  const weakenedPct = ((dryStrengthMpa - slipThreshMpa) / dryStrengthMpa) * 100;
  return { effNormalMpa, slipThreshMpa, dryStrengthMpa, weakenedPct: weakenedPct === 0 ? 0 : weakenedPct };
}
