export function gumbelReturnPeriod(xMm, muMm, betaMm) {
  const z = (xMm - muMm) / Math.max(1, betaMm);
  const pExceed = 1 - Math.exp(-Math.exp(-z));
  return { z, pExceed, returnYrs: pExceed > 0 ? 1 / pExceed : Infinity };
}
export function summarizeFits(d, { targetMm = null } = {}) {
  const x = targetMm ?? d.target_mm;
  return d.fits.map((f) => ({ ...f, targetMm: x, ...gumbelReturnPeriod(x, f.mu_mm, f.beta_mm) }));
}
