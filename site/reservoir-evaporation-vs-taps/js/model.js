export function evapVsTaps(d, { coverPct = 0.10, evapMYr = null } = {}) {
  const eM = evapMYr ?? d.evap_m_yr;
  const evapBcmYr = (d.reservoir_km2 * eM) / 1000; // km2 * m / 1000 = bcm
  const urbanBcmYr = (d.urban_pop_m * 1e6 * d.lpcd * 365) / 1e12;
  const savedBcmYr = evapBcmYr * coverPct * d.evap_cut_under_panel;
  const ratioEvapToUrban = evapBcmYr / Math.max(0.1, urbanBcmYr);
  const floatSolarGw = (d.reservoir_km2 * coverPct * 80) / 1000; // ~80 MW/km2 floating PV -> GW
  return { evapBcmYr, urbanBcmYr, ratioEvapToUrban, savedBcmYr, floatSolarGw, savedPeopleM: (savedBcmYr * 1e12) / (d.lpcd * 365 * 1e6) };
}
