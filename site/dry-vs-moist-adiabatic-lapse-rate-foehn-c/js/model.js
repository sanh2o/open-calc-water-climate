export function compute({ startC = 20, peakKm = 3.0, cloudKm = 1.0 } = {}) {
  const t0 = Number.isFinite(Number(startC)) ? Number(startC) : 20;
  const hPeak = Math.max(0.5, Number.isFinite(Number(peakKm)) ? Number(peakKm) : 3.0);
  const hCloud = Math.max(0, Math.min(hPeak, Number.isFinite(Number(cloudKm)) ? Number(cloudKm) : 1.0));
  const dryRate = 9.8, moistRate = 5.5;
  const tCloud = t0 - dryRate * hCloud;
  const wetClimbKm = hPeak - hCloud;
  const tPeak = tCloud - moistRate * wetClimbKm;
  const tLeeward = tPeak + dryRate * hPeak;
  const foehnGainC = tLeeward - t0;
  return { tPeak, tLeeward, foehnGainC, wetClimbKm };
}
