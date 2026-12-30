export function compute({ flowLps = 150, diamMm = 300, cFactor = 100, lenKm = 1 } = {}) {
  const Q = Math.max(5, Number.isFinite(Number(flowLps)) ? Number(flowLps) : 150) / 1000; // m^3/s
  const D = Math.max(0.05, Number.isFinite(Number(diamMm)) ? Number(diamMm) : 300) / 1000; // m
  const C = Math.max(50, Math.min(160, Number.isFinite(Number(cFactor)) ? Number(cFactor) : 100));
  const L = Math.max(0.1, Number.isFinite(Number(lenKm)) ? Number(lenKm) : 1) * 1000; // m
  // Exact SI Hazen-Williams: h_f = 10.67 * L * Q^1.852 / (C^1.852 * D^4.87)
  const hfM = 10.67 * L * Math.pow(Q, 1.852) / (Math.pow(C, 1.852) * Math.pow(D, 4.87));
  const velMs = Q / (Math.PI * D * D / 4);
  const pumpKw = (9806.65 * Q * hfM) / (0.75 * 1000);
  return { hfM, barDrop: hfM * 0.0980665, velMs, pumpKw };
}
