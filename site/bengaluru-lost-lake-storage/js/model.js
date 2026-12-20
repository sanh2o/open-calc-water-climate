export function lakeStorage(d, { depthM = 1.8, rainMm = 100, runoff = 0.65 } = {}) {
  const histMm3 = (d.historic_lakes_ha * 10000 * depthM) / 1e6;
  const liveMm3 = (d.surviving_lakes_ha * 10000 * depthM) / 1e6;
  const lostMm3 = histMm3 - liveMm3;
  const stormRunoffMm3 = (d.city_area_km2 * (rainMm / 1000) * runoff);
  const absorbedByLostPct = (lostMm3 / Math.max(0.1, stormRunoffMm3)) * 100;
  return { histMm3, liveMm3, lostMm3, lostSharePct: (lostMm3 / histMm3) * 100, stormRunoffMm3, absorbedByLostPct };
}
