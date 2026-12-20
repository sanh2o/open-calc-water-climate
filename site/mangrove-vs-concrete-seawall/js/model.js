export function waveDecay(k, widthM, { targetCutPct = 70 } = {}) {
  const remainingFrac = Math.exp(-k * widthM);
  const cutPct = (1 - remainingFrac) * 100;
  const reqWidthM = -Math.log(1 - targetCutPct / 100) / k;
  return { k, widthM, remainingFrac, cutPct, reqWidthM };
}
