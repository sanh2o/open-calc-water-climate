export function pressureAtm(depthM, rho = 1025) {
  return 1 + (rho * 9.81 * Math.max(0, depthM)) / 101325;
}
export function kgPerCm2(depthM) {
  return pressureAtm(depthM) * 1.03323;
}
export function waterCompressionPct(depthM) {
  const pPa = (pressureAtm(depthM) - 1) * 101325;
  return (pPa / 2.2e9) * 100;
}
