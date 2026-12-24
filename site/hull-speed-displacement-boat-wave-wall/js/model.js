export function hullSpeedKnots(wlMeters) {
  return 2.43 * Math.sqrt(Math.max(0, wlMeters));
}
export function hullSpeedKmh(wlMeters) {
  return hullSpeedKnots(wlMeters) * 1.852;
}
