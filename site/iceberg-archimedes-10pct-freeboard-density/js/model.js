export function submergedFraction(rhoObj, rhoFluid = 1025) {
  return Math.min(1, Math.max(0, rhoObj / Math.max(1, rhoFluid)));
}
export function visibleFractionPct(rhoObj, rhoFluid = 1025) {
  return (1 - submergedFraction(rhoObj, rhoFluid)) * 100;
}
export function keelDepthM(freeboardM, rhoObj = 917, rhoFluid = 1025) {
  const f = submergedFraction(rhoObj, rhoFluid);
  return f >= 1 ? Infinity : freeboardM * (f / (1 - f));
}
