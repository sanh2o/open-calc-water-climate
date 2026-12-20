export function smokeTrend(cities, { extraMult = 1.0 } = {}) {
  return cities.map((c) => {
    const proj = c.recent_d * extraMult;
    const multiple = proj / Math.max(0.1, c.early_d);
    const addedDays = proj - c.early_d;
    return { ...c, proj, multiple, addedDays };
  });
}
