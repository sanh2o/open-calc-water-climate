export function waveSpeedKmh(depthM) {
  return Math.sqrt(9.81 * Math.max(0.1, depthM)) * 3.6;
}
export function greenHeight(hDeepM, dDeepM, dShallowM) {
  return hDeepM * Math.pow(dDeepM / Math.max(0.1, dShallowM), 0.25);
}
export function shoalingFactor(dDeepM, dShallowM) {
  return Math.pow(dDeepM / Math.max(0.1, dShallowM), 0.25);
}
