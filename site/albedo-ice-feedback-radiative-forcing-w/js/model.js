export function absorbedWm2(alpha, insolationWm2 = 340) {
  return insolationWm2 * (1 - alpha);
}
export function albedoForcingWm2(alphaOld, alphaNew, insolationWm2 = 340) {
  return insolationWm2 * (alphaOld - alphaNew);
}
export function globalEquivForcing(localForcingWm2, areaFrac) {
  return localForcingWm2 * areaFrac;
}
