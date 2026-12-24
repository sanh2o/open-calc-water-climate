export function submergedFrac(rhoIce = 917, rhoWater = 1025) {
  return Math.max(0, Math.min(1, rhoIce / Math.max(1, rhoWater)));
}
export function tipHeightM(subDepthM, rhoIce = 917, rhoWater = 1025) {
  const f = submergedFrac(rhoIce, rhoWater);
  return f >= 1 ? 0 : subDepthM * ((1 - f) / f);
}
