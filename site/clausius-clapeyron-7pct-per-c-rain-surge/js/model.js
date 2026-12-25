export function satVaporHpa(tempC) {
  return 6.1094 * Math.exp((17.625 * tempC) / (tempC + 243.04));
}
export function pctRisePerDeg(tempC) {
  return (satVaporHpa(tempC + 0.5) / satVaporHpa(tempC - 0.5) - 1) * 100;
}
export function vaporDensityGM3(tempC) {
  const ePa = satVaporHpa(tempC) * 100;
  return (ePa / (461.5 * (tempC + 273.15))) * 1000;
}
