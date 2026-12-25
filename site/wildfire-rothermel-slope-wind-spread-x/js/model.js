// Simplified Rothermel-inspired additive multiplier R / R0 = 1 + phi_s + phi_w
export function slopeFactor(slopeDeg) {
  const tanS = Math.tan((Math.max(0, slopeDeg) * Math.PI) / 180);
  // Classic Rothermel uses C * (tan slope)^2; calibrated so 30 deg -> ~3.0 (total 4x)
  return 9.0 * tanS * tanS;
}
export function windFactor(windKmh) {
  return 0.032 * Math.pow(Math.max(0, windKmh), 1.6);
}
export function spreadMultiplier(slopeDeg, windKmh) {
  return 1 + slopeFactor(slopeDeg) + windFactor(windKmh);
}
