export function globalFluxWm2(powerTw, areaM2 = 5.1e14) {
  return (Math.max(0, powerTw) * 1e12) / Math.max(1, areaM2);
}
export function areaForGwKm2(targetGw, fluxWm2) {
  return (Math.max(0, targetGw) * 1e9) / (Math.max(1e-4, fluxWm2) * 1e6);
}
