export function sinkStats(z, { years = 20, stormM3M = 25, eff = 0.65 } = {}) {
  const dropM = (z.cm_yr * years) / 100;
  // Energy (kWh) = 9810 * dropM * (stormM3M * 1e6) / (eff * 3.6e6)
  const extraGwh = ((9.81 * dropM * stormM3M * 1e6) / (eff * 3.6e6)) / 1000;
  const yrsToDrop5m = 500 / Math.max(0.1, z.cm_yr);
  return { ...z, dropM, extraGwh, yrsToDrop5m };
}
