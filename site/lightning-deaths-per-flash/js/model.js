export function flashMetrics(regions, { shelterCutPct = 0 } = {}) {
  return regions.map((r) => { const deathsAdj = r.deaths_yr * (1 - shelterCutPct); return { ...r, deathsAdj, deathsPerMFlashes: deathsAdj / Math.max(0.1, r.flashes_m_yr) }; });
}
