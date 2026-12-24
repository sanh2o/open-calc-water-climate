export function grossWaterM3(netM3, eff) {
  return Math.max(0, netM3) / Math.max(0.1, Math.min(1, eff));
}
export function pumpEnergyKwh(grossM3, headM = 40, pumpEff = 0.65) {
  return (grossM3 * 9.81 * Math.max(1, headM)) / (3600 * Math.max(0.1, pumpEff));
}
