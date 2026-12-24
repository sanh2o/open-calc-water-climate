export function rotorCL(alpha) {
  return Math.min(9.5, 2.8 * Math.max(0, alpha));
}
export function rotorLiftKN(windMs, areaM2 = 150, alpha = 3.0) {
  return (0.5 * 1.225 * windMs * windMs * areaM2 * rotorCL(alpha)) / 1000;
}
