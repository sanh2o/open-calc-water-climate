export function compute({ areaKm2 = 25, tpHr = 2.5, rainCm = 1 } = {}) {
  const A = Math.max(0.5, Number.isFinite(Number(areaKm2)) ? Number(areaKm2) : 25);
  const tp = Math.max(0.25, Number.isFinite(Number(tpHr)) ? Number(tpHr) : 2.5);
  const r = Math.max(0.5, Number.isFinite(Number(rainCm)) ? Number(rainCm) : 1);
  // Exact metric SCS triangular UH: qp = (2.08 * A / tp) * r (m^3/s)
  const qpM3s = ((2.08 * A) / tp) * r;
  const baseHr = (8 / 3) * tp;
  const volMm3 = A * r * 0.01; // million m^3
  return { qpM3s, baseHr, volMm3 };
}
