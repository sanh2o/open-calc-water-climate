export function compute({ pressDropHpa, windMs, shelfKm, depthM }) {
  const dP = Math.max(0, Number(pressDropHpa)); // hPa below 1013
  const U = Math.max(5, Number(windMs)); // m/s sustained 10m wind
  const L = Math.max(1, Number(shelfKm)) * 1000; // m shelf width
  const h = Math.max(3, Number(depthM)); // m mean shelf depth
  const rhoW = 1025, rhoA = 1.225, g = 9.81;
  const baroM = (dP * 100) / (rhoW * g); // ~0.995 cm per hPa
  const cd = Math.min(0.0026, 0.0012 + 0.000045 * U); // Powell high-wind drag cap
  const tauWind = rhoA * cd * U * U; // N/m^2 surface wind stress
  const windM = (tauWind * L) / (rhoW * g * h);
  const totalSurgeM = baroM + windM;
  const windShare = totalSurgeM > 0 ? windM / totalSurgeM : 0;
  return { baroM, windM, totalSurgeM, windShare };
}
