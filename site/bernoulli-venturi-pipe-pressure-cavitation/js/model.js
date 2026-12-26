export function throatVelocity(v1, dRatio) {
  const r = Math.max(0.1, dRatio);
  return v1 / (r * r);
}
export function bernoulliThroatBar(p1Bar, v1, dRatio, rho = 998) {
  const v2 = throatVelocity(v1, dRatio);
  const dropPa = 0.5 * rho * (v2 * v2 - v1 * v1);
  return p1Bar - dropPa / 1e5;
}
