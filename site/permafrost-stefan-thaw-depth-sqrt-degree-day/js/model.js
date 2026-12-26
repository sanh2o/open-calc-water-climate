export function stefanThawMeters(tddCDays, kWmK = 1.2, volIceFrac = 0.40) {
  // L_vol (J/m3) = volIceFrac * 334e6; I (K·s) = tddCDays * 86400
  const lVol = Math.max(1e6, volIceFrac * 334e6);
  const heatSec = Math.max(0, tddCDays) * 86400;
  return Math.sqrt((2 * Math.max(0.1, kWmK) * heatSec) / lVol);
}
export function tddNeededForDepth(depthM, kWmK = 1.2, volIceFrac = 0.40) {
  const lVol = Math.max(1e6, volIceFrac * 334e6);
  return (depthM * depthM * lVol) / (2 * Math.max(0.1, kWmK) * 86400);
}
