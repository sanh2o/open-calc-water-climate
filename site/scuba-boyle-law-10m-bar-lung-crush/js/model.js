export function pressureBar(depthM) { return 1 + Math.max(0, depthM) / 10; }
export function volPct(depthM) { return 100 / pressureBar(depthM); }
export function tankMin(depthM, surfaceMin = 60) { return surfaceMin / pressureBar(depthM); }
