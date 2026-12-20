export function exposedArea(d, { slrM = 0.0, surgeM = 0.0 } = {}) {
  const waterLevelM = d.spring_high_tide_m + slrM + surgeM;
  const rows = d.bands.map((b) => ({ ...b, exposed: b.elev_m <= waterLevelM + 1e-9 }));
  const totalExposedKm2 = rows.filter((r) => r.exposed).reduce((a, r) => a + r.area_km2, 0);
  return { waterLevelM, rows, totalExposedKm2, shareOfCityPct: (totalExposedKm2 / d.city_total_km2) * 100 };
}
