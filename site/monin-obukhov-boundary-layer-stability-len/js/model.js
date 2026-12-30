export function compute({ uStar = 0.25, heatWm2 = 200 } = {}) {
  const us = Math.max(0.08, Number.isFinite(Number(uStar)) ? Number(uStar) : 0.25);
  const H = Number.isFinite(Number(heatWm2)) ? Number(heatWm2) : 200; // W/m^2 (+convective day, -stable night)
  const rho = 1.225, cp = 1005, kappa = 0.4, g = 9.80665, T = 298.15;
  const qKin = H / (rho * cp); // K*m/s
  if (Math.abs(qKin) < 1e-6) return { lMoM: 9999, absLM: 9999, zOverL100: 0, unstable: 0 };
  const lMoM = -(Math.pow(us, 3) * T) / (kappa * g * qKin);
  const absLM = Math.abs(lMoM);
  return { lMoM, absLM, zOverL100: 100 / lMoM, unstable: H > 0 ? 1 : 0 };
}
