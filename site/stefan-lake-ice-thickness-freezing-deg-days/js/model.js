export function compute({ fdd = 100, alphaCm = 2.7 } = {}) {
  const F = Math.max(1, Number.isFinite(Number(fdd)) ? Number(fdd) : 100);
  const a = Math.max(1.0, Math.min(3.5, Number.isFinite(Number(alphaCm)) ? Number(alphaCm) : 2.7));
  const thickCm = a * Math.sqrt(F);
  const thickIn = thickCm / 2.54;
  const fddFor50Cm = Math.pow(50 / a, 2);
  return { thickCm, thickIn, fddFor50Cm };
}
