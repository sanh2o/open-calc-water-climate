export function compute({ wsMs = 0.03, uStarMs = 0.10 } = {}) {
  const ws = Math.max(0.001, Number.isFinite(Number(wsMs)) ? Number(wsMs) : 0.03);
  const us = Math.max(0.01, Number.isFinite(Number(uStarMs)) ? Number(uStarMs) : 0.10);
  const rouseZ = ws / (0.41 * us);
  // Concentration at mid-depth relative to 5% bed ref: ((1-0.5)/0.5 * 0.05/0.95)^Z = (1/19)^Z
  const midDepthPct = Math.pow(1 / 19, rouseZ) * 100;
  const modeCode = rouseZ < 0.8 ? 1 : rouseZ < 1.2 ? 2 : rouseZ < 2.5 ? 3 : 4; // 1=wash, 2=full susp, 3=50% susp, 4=bedload
  return { rouseZ, midDepthPct, modeCode };
}
