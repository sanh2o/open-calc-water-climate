export function lightPct(depthM, k = 0.023) {
  return 100 * Math.exp(-Math.max(0, k) * Math.max(0, depthM));
}
export function euphoticDepthM(k = 0.023) {
  return Math.log(100) / Math.max(0.001, k);
}
