export function tideAmp(phaseDeg, r = 0.46) {
  const th = (phaseDeg * Math.PI) / 180;
  return Math.sqrt(1 + r * r + 2 * r * Math.cos(2 * th));
}
export function springNeapRatio(r = 0.46) {
  return (1 + r) / Math.max(0.01, 1 - r);
}
