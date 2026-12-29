export function compute({ aVal, bVal, mag, windowYr }) {
  const a = Number(aVal);
  const b = Math.max(0.5, Math.min(1.45, Number(bVal)));
  const M = Math.max(3.0, Math.min(9.5, Number(mag)));
  const T = Math.max(1, Number(windowYr));
  const ratePerYr = Math.pow(10, a - b * M);
  const returnYr = 1 / ratePerYr;
  const probWindow = 1 - Math.exp(-ratePerYr * T);
  // How many (M - 1) quakes equal the energy of one M quake (10^1.5 = 31.62)
  // Fraction of total band energy carried by the top 1.0 magnitude step: 1 - 10^(-(1.5 - b))
  const topUnitEnergyShare = 1 - Math.pow(10, -(1.5 - b));
  const m4Equiv = Math.pow(10, 1.5 * (M - 4.0));
  return { ratePerYr, returnYr, probWindow, topUnitEnergyShare, m4Equiv };
}
