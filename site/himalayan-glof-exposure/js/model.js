export function glofExposure(basins, { mwScale = 1.0 } = {}) {
  const rows = basins.map((b) => {
    const expMw = b.high_risk_mw * mwScale;
    const expSharePct = (b.high_risk_mw / b.hydro_mw) * 100;
    const mwPerCritLake = expMw / Math.max(1, b.crit_lakes);
    return { ...b, expMw, expSharePct, mwPerCritLake };
  });
  const totalCritLakes = rows.reduce((a, r) => a + r.crit_lakes, 0);
  const totalHydroMw = rows.reduce((a, r) => a + r.hydro_mw, 0);
  const totalHighRiskMw = rows.reduce((a, r) => a + r.expMw, 0);
  return { rows, totalCritLakes, totalHydroMw, totalHighRiskMw, overallPct: (totalHighRiskMw / (totalHydroMw * mwScale)) * 100 };
}
