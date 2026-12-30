export function compute({ returnYr = 100, meanQ = 500, stdQ = 150 } = {}) {
  const T = Math.max(2, Number.isFinite(Number(returnYr)) ? Number(returnYr) : 100);
  const mu = Math.max(10, Number.isFinite(Number(meanQ)) ? Number(meanQ) : 500);
  const sd = Math.max(5, Number.isFinite(Number(stdQ)) ? Number(stdQ) : 150);
  const gamma = 0.5772156649; // Euler-Mascheroni
  const yT = -Math.log(-Math.log(1 - 1 / T));
  const kT = (Math.sqrt(6) / Math.PI) * (yT - gamma);
  const qT = mu + kT * sd;
  return { qT, kT, ratioToMean: qT / mu, annualProbPct: 100 / T };
}
