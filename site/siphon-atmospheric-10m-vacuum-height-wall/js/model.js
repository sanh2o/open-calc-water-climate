export function pAtmKpa(altM = 0) {
  return 101.325 * Math.exp(-Math.max(0, altM) / 8500);
}
export function pVapKpa(tempC = 20) {
  // Buck equation approximation for liquid water (0..100 C)
  return 0.61121 * Math.exp((18.678 - tempC / 234.5) * (tempC / (257.14 + tempC)));
}
export function maxSiphonM(altM = 0, tempC = 20) {
  const diff = pAtmKpa(altM) - pVapKpa(tempC);
  return diff <= 0 ? 0 : diff / 9.80665;
}
