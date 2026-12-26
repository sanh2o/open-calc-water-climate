export function osmoticPressureBar(tdsGl, tempC = 25) {
  // Van 't Hoff approx for NaCl-dominated water: M = tds / 58.44, i = 1.9, R = 0.08314 L·bar/(mol·K)
  const molar = Math.max(0, tdsGl) / 58.44;
  return 1.9 * molar * 0.08314 * (tempC + 273.15);
}
export function idealMinKwhPerM3(tdsGl, recovery = 0.50, tempC = 25) {
  // Finite-recovery minimum energy factor: (1/r)*ln(1/(1-r)) * pi_bar / 36
  const pi = osmoticPressureBar(tdsGl, tempC);
  const r = Math.min(0.9, Math.max(0.05, recovery));
  const recFactor = (1 / r) * Math.log(1 / (1 - r));
  return (pi * recFactor) / 36; // 1 bar·m3 = 100 kJ = 1/36 kWh
}
