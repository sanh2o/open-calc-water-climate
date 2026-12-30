export function compute({ velMs = 0.02, viscA = 10, inertB = 500 } = {}) {
  const v = Math.max(0.0005, Number.isFinite(Number(velMs)) ? Number(velMs) : 0.02);
  const a = Math.max(1, Number.isFinite(Number(viscA)) ? Number(viscA) : 10);
  const b = Math.max(0, Number.isFinite(Number(inertB)) ? Number(inertB) : 500);
  const linGrad = a * v;
  const quadGrad = b * v * v;
  const totalGrad = linGrad + quadGrad;
  const nonLinPct = (quadGrad / totalGrad) * 100;
  const vCross = b > 0 ? a / b : 999;
  return { totalGrad, linGrad, quadGrad, nonLinPct, vCross };
}
