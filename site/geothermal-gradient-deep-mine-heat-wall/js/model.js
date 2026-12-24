export function rockTempC(depthKm, gradCkm = 25, surfC = 18) {
  return surfC + gradCkm * Math.max(0, depthKm);
}
