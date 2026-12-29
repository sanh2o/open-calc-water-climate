export function compute({ diamCm, iceDens, altKm }) {
  const d = Math.max(0.5, Number(diamCm)) / 100; // m
  const rhoI = Math.max(500, Math.min(920, Number(iceDens))); // kg/m^3
  const alt = Math.max(0, Number(altKm)); // km
  const g = 9.81, cd = 0.55;
  const rhoA0 = 1.225; // sea level air kg/m^3
  const rhoAAlt = rhoA0 * Math.exp(-alt / 8.5);
  const massKg = rhoI * (Math.PI / 6) * Math.pow(d, 3);
  const massG = massKg * 1000;
  const impactMs = Math.sqrt((4 * rhoI * g * d) / (3 * rhoA0 * cd));
  const updraftMs = Math.sqrt((4 * rhoI * g * d) / (3 * rhoAAlt * cd));
  const impactJ = 0.5 * massKg * impactMs * impactMs;
  return { massG, impactMs, updraftMs, impactJ };
}
