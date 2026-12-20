export function checkOnsetYear(y, rule = { min_station_pct: 60, min_rain_mm: 2.5, max_olr_wm2: 200, min_wind_kt: 15 }) {
  const rainOk = y.station_pct >= rule.min_station_pct && y.day1_mm >= rule.min_rain_mm && y.day2_mm >= rule.min_rain_mm;
  const olrOk = y.olr < rule.max_olr_wm2;
  const windOk = y.wind_kt >= rule.min_wind_kt;
  const passedCount = [rainOk, olrOk, windOk].filter(Boolean).length;
  return { ...y, rainOk, olrOk, windOk, passedCount, fullMatch: passedCount === 3 };
}
export function auditYears(d, ruleOverride = null) {
  const rows = d.years.map((y) => checkOnsetYear(y, ruleOverride ?? d.rule));
  return { rows, fullMatches: rows.filter((r) => r.fullMatch).length, total: rows.length };
}
