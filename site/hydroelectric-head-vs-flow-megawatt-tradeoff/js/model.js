export function hydroMW(qM3s, headM, eff = 0.90) {
  return (eff * 1000 * 9.81 * Math.max(0, qM3s) * Math.max(0, headM)) / 1e6;
}
export function flowForMW(targetMW, headM, eff = 0.90) {
  return (targetMW * 1e6) / (eff * 1000 * 9.81 * Math.max(1, headM));
}
export function turbineType(headM) {
  if (headM >= 250) return 'Pelton jet';
  if (headM >= 40) return 'Francis';
  return 'Kaplan propeller';
}
