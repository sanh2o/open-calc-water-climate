export function meltCurve(basin, year) {
  if (year <= basin.peak_year) {
    const dt = (basin.peak_year - year) / 30;
    return basin.peak_idx * Math.exp(-0.22 * dt * dt);
  }
  const decay = (year - basin.peak_year) / Math.max(1, 2100 - basin.peak_year);
  return basin.peak_idx + (basin.y2100_idx - basin.peak_idx) * Math.pow(decay, 0.85);
}
export function summarizeBasins(basins, year = 2060) {
  return basins.map((b) => {
    const val = meltCurve(b, year);
    return { ...b, val, pastPeak: year > b.peak_year, dropFromPeakPct: ((b.peak_idx - val) / b.peak_idx) * 100 };
  });
}
