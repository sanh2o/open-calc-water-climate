export function compute({ cRunoff = 0.75, rainMmHr = 100, areaHa = 20 } = {}) {
  const C = Math.max(0.05, Math.min(1.0, Number.isFinite(Number(cRunoff)) ? Number(cRunoff) : 0.75));
  const I = Math.max(5, Number.isFinite(Number(rainMmHr)) ? Number(rainMmHr) : 100);
  const A = Math.max(0.5, Number.isFinite(Number(areaHa)) ? Number(areaHa) : 20);
  // Exact SI Rational formula: Q (m^3/s) = C * I(mm/hr) * A(ha) / 360
  const qM3s = (C * I * A) / 360;
  const qLps = qM3s * 1000;
  // Concrete circular pipe diameter needed at v = 2.0 m/s
  const pipeDiamM = Math.sqrt((4 * qM3s) / (Math.PI * 2.0));
  return { qM3s, qLps, pipeDiamM, olympicPerHr: (qM3s * 3600) / 2500 };
}
