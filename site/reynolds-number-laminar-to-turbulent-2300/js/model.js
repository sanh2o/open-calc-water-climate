export function reynolds(vMs, diamM, rho = 1000, muPas = 0.001) {
  return (rho * Math.max(0, vMs) * Math.max(1e-6, diamM)) / Math.max(1e-6, muPas);
}
export function reRegime(re) {
  if (re < 2300) return 'Laminar (smooth)';
  if (re <= 4000) return 'Transitional';
  return 'Turbulent (chaotic)';
}
