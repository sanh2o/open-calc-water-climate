export function floatAbovePct(rhoBody, rhoWater) {
  return Math.max(0, (1 - rhoBody / Math.max(1, rhoWater)) * 100);
}
export function netLiftKg(massKg, rhoBody, rhoWater) {
  return massKg * (rhoWater / Math.max(1, rhoBody) - 1);
}
