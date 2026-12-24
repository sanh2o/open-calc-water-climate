export function tsunamiKmh(depthM, g = 9.81) {
  return Math.sqrt(g * Math.max(0.1, depthM)) * 3.6;
}
export function shoalMult(depthM, h0 = 4000) {
  return Math.pow(h0 / Math.max(0.1, depthM), 0.25);
}
