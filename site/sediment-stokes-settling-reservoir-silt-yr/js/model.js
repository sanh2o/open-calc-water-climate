export function stokesVelocityMmS(dUm, rhoP = 2650, rhoF = 998, mu = 0.001) {
  const d = Math.max(0, dUm) * 1e-6;
  const vMs = ((rhoP - rhoF) * 9.80665 * d * d) / (18 * Math.max(1e-6, mu));
  return vMs * 1000;
}
export function timeToFallHours(depthM, dUm) {
  const vMs = stokesVelocityMmS(dUm) / 1000;
  return vMs > 0 ? (depthM / vMs) / 3600 : Infinity;
}
