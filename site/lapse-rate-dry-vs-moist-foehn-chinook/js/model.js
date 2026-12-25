export const DALR = 9.8; // dry adiabatic C/km
export const MALR = 5.5; // illustrative moist adiabatic C/km
export function leeTempC(startTempC, peakKm, cloudBaseKm) {
  const dryClimb = Math.min(peakKm, cloudBaseKm);
  const moistClimb = Math.max(0, peakKm - cloudBaseKm);
  const tPeak = startTempC - DALR * dryClimb - MALR * moistClimb;
  return tPeak + DALR * peakKm; // descends dry all the way down
}
export function netFoehnWarmingC(peakKm, cloudBaseKm) {
  return Math.max(0, peakKm - cloudBaseKm) * (DALR - MALR);
}
