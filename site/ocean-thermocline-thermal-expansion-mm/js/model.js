// Approximate seawater thermal expansion coefficient alpha (1/K) as function of T (C)
export function seawaterAlpha(tempC = 15) {
  return (1.1 + 0.068 * Math.max(0, tempC)) * 1e-4;
}
export function seaRiseCm(depthM, deltaT, tempC = 15) {
  return seawaterAlpha(tempC) * depthM * deltaT * 100;
}
