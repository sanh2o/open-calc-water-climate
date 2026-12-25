export const OMEGA_EARTH = 7.2921e-5;
export function coriolisF(latDeg) {
  return 2 * OMEGA_EARTH * Math.sin((Math.max(0.5, Math.abs(latDeg)) * Math.PI) / 180);
}
export function rossbyNumber(velMs, lengthM, latDeg = 45) {
  return velMs / (coriolisF(latDeg) * Math.max(0.01, lengthM));
}
