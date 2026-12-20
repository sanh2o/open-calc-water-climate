export function leakEnergy(c, { kwhM3 = 0.65, tariff = 0.14, nrwOverride = null } = {}) {
  const nrw = nrwOverride !== null ? nrwOverride : c.nrw_pct;
  const lostM3M = c.supply_m3_m * (nrw / 100);
  const wastedGwh = (lostM3M * 1e6 * kwhM3) / 1e6;
  const costUsdM = (wastedGwh * 1e6 * tariff) / 1e6;
  const homesYr = (wastedGwh * 1000) / 3.5; // 3,500 kWh/home/yr
  return { ...c, nrw, lostM3M, wastedGwh, costUsdM, homesYr };
}
