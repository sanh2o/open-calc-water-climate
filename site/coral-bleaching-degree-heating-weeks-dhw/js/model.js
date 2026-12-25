export function dhwScore(excessC, weeks) {
  if (excessC < 1.0) return 0; // NOAA HotSpot >= +1 C threshold
  return excessC * Math.min(12, Math.max(0, weeks)); // 12-week rolling window
}
export function bleachAlert(dhw) {
  if (dhw >= 8) return 'Alert Level 2 (Severe)';
  if (dhw >= 4) return 'Alert Level 1 (Bleaching)';
  if (dhw > 0) return 'Warning';
  return 'No Stress';
}
