export function boltKwh(gj) {
  return Math.max(0, gj) * (1000 / 3.6);
}
export function usableKwh(gj, effPct = 10) {
  return boltKwh(gj) * (Math.max(0, Math.min(100, effPct)) / 100);
}
export function homeDays(usable, kwhPerDay = 10) {
  return usable / Math.max(1, kwhPerDay);
}
export function toastSlices(usable, kwhPerSlice = 0.025) {
  return usable / kwhPerSlice;
}
