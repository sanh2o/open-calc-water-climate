export function compute({ bodMgL, kdPerDay, krPerDay }) {
  const L0 = Math.max(1, Number(bodMgL));
  const kd = Math.max(0.05, Number(kdPerDay));
  let kr = Math.max(0.05, Number(krPerDay));
  if (Math.abs(kr - kd) < 0.005) kr = kd + 0.005;
  const doSat = 9.0, D0 = 0.5; // mg/L initial deficit -> DO0 = 8.5 mg/L
  // Exact critical time tc:
  const tc = (1 / (kr - kd)) * Math.log((kr / kd) * (1 - (D0 * (kr - kd)) / (kd * L0)));
  const tCrit = Math.max(0, tc);
  const dCrit = (kd * L0 / (kr - kd)) * (Math.exp(-kd * tCrit) - Math.exp(-kr * tCrit)) + D0 * Math.exp(-kr * tCrit);
  const minDo = Math.max(0, doSat - dCrit);
  const critKm = tCrit * 36; // 1.5 km/hr = 36 km/day
  return { tCrit, critKm, maxDeficit: dCrit, minDo };
}
