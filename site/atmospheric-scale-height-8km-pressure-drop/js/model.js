export const SCALE_HEIGHT_KM = 8.4;
export function pressureFrac(altKm, scaleH = SCALE_HEIGHT_KM) {
  return Math.exp(-Math.max(0, altKm) / scaleH);
}
export function pressureHpa(altKm, scaleH = SCALE_HEIGHT_KM) {
  return 1013.25 * pressureFrac(altKm, scaleH);
}
export function halvingAltitudeKm(scaleH = SCALE_HEIGHT_KM) {
  return scaleH * Math.LN2;
}
