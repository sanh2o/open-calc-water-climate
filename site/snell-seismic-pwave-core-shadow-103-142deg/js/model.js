export function compute({ incDeg = 35, vMantle = 13.7, vCore = 8.1 } = {}) {
  const th1 = Math.max(0, Math.min(89, Number(incDeg) || 35)) * Math.PI / 180;
  const v1 = Math.max(6, Number(vMantle) || 13.7);
  const v2 = Math.max(4, Number(vCore) || 8.1);
  const sin2 = Math.min(1, (v2 / v1) * Math.sin(th1));
  const th2Deg = Math.asin(sin2) * 180 / Math.PI;
  const bendDeg = Math.max(0, (Number(incDeg) || 0) - th2Deg);
  const maxRefrDeg = Math.asin(Math.min(1, v2 / v1)) * 180 / Math.PI;
  return { th2Deg, bendDeg, maxRefrDeg, velDropPct: Math.max(0, (1 - v2 / v1) * 100) };
}
