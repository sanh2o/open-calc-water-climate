export const SIGMA = 5.670374419e-8;
export function equilibriumTempK(solarWm2, albedo) {
  const absorbed = (solarWm2 * (1 - Math.min(0.99, Math.max(0, albedo)))) / 4;
  return Math.pow(absorbed / SIGMA, 0.25);
}
export function kelvinToC(k) {
  return k - 273.15;
}
