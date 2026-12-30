export function compute({ deltaThetaK, deltaWindMs, layerM }) {
  const dT = Math.max(0.1, Number(deltaThetaK));
  const dU = Math.max(1, Number(deltaWindMs));
  const dz = Math.max(20, Number(layerM));
  const g = 9.80665, T0 = 285;
  // Ri = (g / T0) * dT * dz / (dU * dU)
  const ri = (g / T0) * (dT * dz) / (dU * dU);
  const unstable = ri < 0.25 ? 1 : 0;
  const critWindMs = Math.sqrt((g / T0) * dT * dz / 0.25);
  return { ri, unstable, critWindMs, safetyRatio: ri / 0.25 };
}
