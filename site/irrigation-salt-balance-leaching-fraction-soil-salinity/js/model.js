export function compute({ waterEc, cropMaxEc, etMmYr, leachPct }) {
  const ecW = Math.max(0.1, Number(waterEc)); // dS/m
  const ecTarget = Math.max(0.5, Number(cropMaxEc)); // dS/m crop threshold
  const et = Math.max(200, Number(etMmYr)); // mm/yr
  const lf = Math.max(0.02, Math.min(0.60, Number(leachPct) / 100));
  const denom = Math.max(0.1, 5 * ecTarget - ecW);
  const reqLf = Math.min(0.95, ecW / denom);
  // Exact inverse of FAO-29 Rhoades: EC_e = EC_w * (1 + LF) / (5 * LF)
  const eqSoilEc = (ecW * (1 + lf)) / (5 * lf);
  const appliedMm = et / (1 - lf);
  // 1 dS/m ~ 640 mg/L = 0.64 kg/m^3; 1 mm/ha = 10 m^3/ha -> 0.0064 t/ha per (mm * dS/m)
  const saltTonHa = appliedMm * ecW * 0.0064;
  return { reqLf, eqSoilEc, appliedMm, saltTonHa };
}
