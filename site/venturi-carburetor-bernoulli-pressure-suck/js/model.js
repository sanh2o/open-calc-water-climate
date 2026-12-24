export function venturiSpeed(v1, ratio) {
  return v1 * ratio * ratio;
}
export function venturiDropKpa(v1, ratio, rho = 1000) {
  const v = (0.5 * rho * v1 * v1 * (Math.pow(ratio, 4) - 1)) / 1000;
  return Math.abs(v) < 1e-12 ? 0 : v;
}
