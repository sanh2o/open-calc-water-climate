export function compute({ capInflowRatio, sedInflowMtYr }) {
  const ci = Math.max(0.001, Number(capInflowRatio));
  const sed = Math.max(0.5, Number(sedInflowMtYr));
  // Gill (1979) analytical fit to Brune (1953) median curve:
  const trapFrac = (ci * ci) / (0.994701 * ci * ci + 0.006297 * ci + 3e-6);
  const clamped = Math.max(0, Math.min(0.999, trapFrac));
  const trappedMtYr = sed * clamped;
  const passedMtYr = sed - trappedMtYr;
  // ~1.3 t/m3 bulk density => 1 Mt silt ≈ 0.77 million m3 (MCM) lost storage
  const storageLostMcmYr = trappedMtYr / 1.3;
  return { trapPct: clamped * 100, trappedMtYr, passedMtYr, storageLostMcmYr };
}
