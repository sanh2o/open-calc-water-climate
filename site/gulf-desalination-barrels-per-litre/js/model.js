export function desalOil(d, kwhM3, { popM = d.pop_m, lpcd = d.lpcd } = {}) {
  const m3Yr = (popM * 1e6 * lpcd * 365) / 1000;
  const gwhYr = (m3Yr * kwhM3) / 1e6;
  const boeYrM = (gwhYr * 1e6) / d.kwh_e_per_boe / 1e6;
  const boePerPersonYr = (boeYrM * 1e6) / (popM * 1e6);
  const kwhPerPersonDay = (lpcd / 1000) * kwhM3;
  return { m3Yr, gwhYr, boeYrM, boePerPersonYr, kwhPerPersonDay };
}
