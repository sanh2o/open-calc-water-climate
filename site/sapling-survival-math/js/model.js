export function impliedCanopy(d, survivalRate, { treesPerHa = null, saplingsM = null } = {}) {
  const sM = saplingsM ?? d.saplings_m;
  const density = treesPerHa ?? d.trees_per_ha;
  const survivorsM = sM * survivalRate;
  const areaHa = (survivorsM * 1e6) / density;
  const areaKm2 = areaHa / 100;
  return { survivalPct: survivalRate * 100, survivorsM, areaHa, areaKm2, districtSharePct: (areaKm2 / 3500) * 100 };
}
export function summarizeRates(d, opts = {}) {
  return d.survival_rates.map((r) => impliedCanopy(d, r, opts));
}
