export function driftMeters(mmPerYr, years) {
  return (Math.max(0, mmPerYr) * Math.max(0, years)) / 1000;
}
export function yearsToCrossKm(mmPerYr, km) {
  return (Math.max(0.01, km) * 1e6) / Math.max(1, mmPerYr);
}
export function vsFingernail(mmPerYr) {
  return mmPerYr / 36;
}
