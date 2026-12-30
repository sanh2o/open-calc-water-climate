export function compute({ depthM = 0.5, slopePct = 0.5, grainMm = 20 } = {}) {
  const h = Math.max(0.05, Number.isFinite(Number(depthM)) ? Number(depthM) : 0.5);
  const S = Math.max(0.0005, (Number.isFinite(Number(slopePct)) ? Number(slopePct) : 0.5) / 100);
  const d = Math.max(0.0002, (Number.isFinite(Number(grainMm)) ? Number(grainMm) : 20) / 1000);
  const sgMinus1 = 1.65; // quartz (2.65 - 1)
  const shields = (h * S) / (sgMinus1 * d);
  const critDepthM = (0.047 * sgMinus1 * d) / S;
  const maxGrainMm = ((h * S) / (0.047 * sgMinus1)) * 1000;
  return { shields, critDepthM, maxGrainMm, moving: shields >= 0.047 - 1e-9 ? 1 : 0 };
}
