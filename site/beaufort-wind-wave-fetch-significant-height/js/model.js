export function compute({ windMs, fetchKm }) {
  const U = Math.max(1, Number(windMs));
  const F = Math.max(0.5, Number(fetchKm)) * 1000; // meters
  const g = 9.81;
  // JONSWAP fetch-limited Hs capped by Pierson-Moskowitz fully developed sea
  const hsFetch = 0.0016 * U * Math.sqrt(F / g);
  const hsFull = 0.22 * (U * U) / g;
  const hsM = Math.min(hsFetch, hsFull);
  const tpFetch = 0.286 * Math.pow(F / g, 1 / 3) * Math.pow(U / g, 1 / 3);
  const tpFull = 0.77 * U;
  const peakPeriodS = Math.min(tpFetch, tpFull);
  const rogueM = 2.0 * hsM;
  return { hsM, hsFull, peakPeriodS, rogueM };
}
