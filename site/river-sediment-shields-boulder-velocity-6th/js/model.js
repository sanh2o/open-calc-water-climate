// Illustrative sixth-power scaling anchored at 1 m/s -> 0.5 kg cobble (~7 cm)
export function maxRockMassKg(velMs, baseKgAt1Ms = 0.5) {
  return baseKgAt1Ms * Math.pow(Math.max(0, velMs), 6);
}
export function maxRockDiamCm(velMs, baseCmAt1Ms = 7.1) {
  return baseCmAt1Ms * Math.pow(Math.max(0, velMs), 2);
}
export function competenceRatio(v2, v1) {
  return Math.pow(v2 / Math.max(0.01, v1), 6);
}
