export function compute({ flowM3s = 400, dispCoeff = 400 } = {}) {
  const Q = Math.max(20, Number(flowM3s) || 400);
  const K = Math.max(50, Number(dispCoeff) || 400); // longitudinal dispersion m2/s
  const areaM2 = 5000; // typical estuary cross-section m2
  // 1D steady profile c(x)/c0 = exp(-Q*x / (K*A)) => 1% sea-salt limit (0.35 ppt drink limit) at x = ln(100)*K*A/Q
  const lengthKm = (Math.log(100) * K * areaM2) / (Q * 1000);
  const halfSaltKm = (Math.log(2) * K * areaM2) / (Q * 1000);
  const flushDays = (lengthKm * 1000 * areaM2) / (Q * 86400);
  return { lengthKm, halfSaltKm, flushDays, freshVelMs: Q / areaM2 };
}
