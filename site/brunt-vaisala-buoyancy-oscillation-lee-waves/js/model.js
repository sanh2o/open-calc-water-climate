export function compute({ lapseCPerKm, tempK, windMs }) {
  const gamma = Math.min(9.7, Number(lapseCPerKm)); // environmental lapse rate C/km
  const T = Math.max(180, Number(tempK)); // K
  const U = Math.max(1, Number(windMs)); // m/s cross-barrier wind
  const g = 9.81, gammaD = 9.8; // dry adiabatic lapse rate C/km
  const stabMargin = Math.max(0.1, gammaD - gamma); // C/km
  const nSq = (g / T) * (stabMargin / 1000); // s^-2
  const nFreq = Math.sqrt(nSq); // rad/s
  const periodMin = (2 * Math.PI) / nFreq / 60;
  const leeWaveKm = (2 * Math.PI * U) / nFreq / 1000;
  return { nFreq, periodMin, leeWaveKm, stabMargin };
}
