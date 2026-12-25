// Glen flow law n = 3, temperate ice A ≈ 2.4e-24 Pa^-3 s^-1
export const GLEN_A = 2.4e-24;
export function glacierVelMYr(thickM, slopeDeg, n = 3) {
  const rho = 917, g = 9.81;
  const sinA = Math.sin((Math.max(0.1, slopeDeg) * Math.PI) / 180);
  const coeff = (2 * GLEN_A) / (n + 1);
  const uMs = coeff * Math.pow(rho * g * sinA, n) * Math.pow(Math.max(1, thickM), n + 1);
  return uMs * 31557600;
}
