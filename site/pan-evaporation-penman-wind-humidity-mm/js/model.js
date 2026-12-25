export function satVaporKpa(tempC) {
  return 0.6108 * Math.exp((17.27 * tempC) / (tempC + 237.3));
}
export function vpdKpa(tempC, rhPct) {
  return satVaporKpa(tempC) * Math.max(0, 1 - rhPct / 100);
}
// Simplified Dalton aerodynamic pan evaporation (mm/day)
export function evapMmDay(tempC, rhPct, windMs = 2) {
  return 2.6 * vpdKpa(tempC, rhPct) * (1 + 0.54 * Math.max(0, windMs));
}
