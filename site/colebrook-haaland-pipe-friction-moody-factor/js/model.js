export function compute({ re = 100000, relRough = 0.0002 } = {}) {
  const R = Math.max(4000, Number.isFinite(Number(re)) ? Number(re) : 100000);
  const eps = Math.max(0, Math.min(0.05, Number.isFinite(Number(relRough)) ? Number(relRough) : 0.0002));
  const invSqrtF = -1.8 * Math.log10(Math.pow(eps / 3.7, 1.11) + 6.9 / R);
  const fDarcy = 1 / (invSqrtF * invSqrtF);
  const fFanning = fDarcy / 4;
  return { fDarcy, fFanning, ratioVsSmooth: fDarcy / 0.018 };
}
