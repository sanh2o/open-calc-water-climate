export function harvestsLeft(z, { minViableM = 9, pumpMult = 1.0 } = {}) {
  const usableM = Math.max(0, z.thick_m - minViableM);
  const yrs = usableM / Math.max(0.01, z.drop_m_yr * pumpMult);
  return { ...z, usableM, yrsLeft: yrs };
}
