export function riverLoad(city, { tankDivertOverride = null, popShareOverride = null } = {}) {
  const td = tankDivertOverride ?? city.tank_divert;
  const ps = popShareOverride ?? city.pop_share;
  const totalPopT = (city.idols_k * 1000 * city.avg_kg * ps) / 1000;
  const divertedT = totalPopT * td;
  const naturalLoadT = totalPopT - divertedT;
  const tonnesPerKm = naturalLoadT / Math.max(1, city.river_km);
  return { ...city, tdPct: td * 100, psPct: ps * 100, totalPopT, divertedT, naturalLoadT, tonnesPerKm };
}
export function summarizeCities(cities, opts = {}) {
  return cities.map((c) => riverLoad(c, opts));
}
