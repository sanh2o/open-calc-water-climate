export function evWater(d, { kwh = 75, recoveryMult = 1.0 } = {}) {
  const lceKg = kwh * d.lce_kg_per_kwh;
  const brineL = (lceKg * d.brine_l_per_kg_lce) / recoveryMult;
  const freshL = lceKg * d.fresh_l_per_kg_lce;
  return { kwh, lceKg, brineL, freshL, brineVsFresh: brineL / freshL };
}
