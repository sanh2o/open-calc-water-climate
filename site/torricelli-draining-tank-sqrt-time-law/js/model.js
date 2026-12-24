export function elapsedFrac(levelFrac) {
  return 1 - Math.sqrt(Math.max(0, Math.min(1, levelFrac)));
}
export function totalDrainS(areaRatio, heightM) {
  return areaRatio * Math.sqrt((2 * Math.max(0, heightM)) / 9.81);
}
