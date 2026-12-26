export function peakRunoffM3s(c, rainMmHr, areaKm2) {
  // Q (m3/s) = C * i (mm/hr) * A (km2) / 3.6
  return (Math.max(0, c) * Math.max(0, rainMmHr) * Math.max(0, areaKm2)) / 3.6;
}
export function runoffVolumeM3(c, rainMm, areaKm2) {
  return Math.max(0, c) * Math.max(0, rainMm) * Math.max(0, areaKm2) * 1000;
}
