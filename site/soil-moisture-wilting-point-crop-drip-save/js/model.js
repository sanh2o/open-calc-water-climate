export function availableWaterMm(fc, pwp, rootDepthM = 1.0) {
  return Math.max(0, fc - pwp) * Math.max(0, rootDepthM) * 1000;
}
export function daysBetweenIrrigations(tawMm, madFrac = 0.50, etMmDay = 5.0) {
  const raw = tawMm * madFrac;
  return raw / Math.max(0.5, etMmDay);
}
export function grossWaterNeededMm(netMm, appEff = 0.90) {
  return netMm / Math.max(0.2, appEff);
}
