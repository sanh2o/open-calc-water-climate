export function compute({ litersDay, sunHrs, canopyM2 }) {
  const L = Math.max(1, Number(litersDay));
  const hrs = Math.max(4, Math.min(16, Number(sunHrs)));
  const A = Math.max(1, Number(canopyM2));
  const hVapMj = 2.43; // MJ/kg at ~30C
  const dailyKwh = (L * hVapMj) / 3.6;
  const latentKw = dailyKwh / hrs;
  const acUnitsEq = latentKw / 3.517; // 1 ton (~3.517 kW) residential split AC
  const fluxWm2 = (latentKw * 1000) / A;
  return { dailyKwh, latentKw, acUnitsEq, fluxWm2 };
}
