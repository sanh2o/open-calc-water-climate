export function compute({ lengthKm, depthM, modeN, windMs }) {
  const L = Math.max(0.2, Number(lengthKm)) * 1000; // m
  const h = Math.max(2, Number(depthM)); // m
  const n = Math.max(1, Math.round(Number(modeN)));
  const U = Math.max(2, Number(windMs)); // m/s
  const g = 9.81;
  const celerityMs = Math.sqrt(g * h);
  const periodSec = (2 * L) / (n * celerityMs);
  const periodMin = periodSec / 60;
  const periodHr = periodMin / 60;
  // Wind setup end-to-end total drop (m)
  const setupTotalM = (1.225 * 0.0018 * U * U * L) / (1000 * g * h);
  const ampM = 0.5 * setupTotalM;
  return { celerityMs, periodMin, periodHr, setupTotalM, ampM };
}
