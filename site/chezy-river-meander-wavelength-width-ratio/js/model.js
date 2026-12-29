export function compute({ widthM, sinuosity }) {
  const W = Math.max(1, Number(widthM));
  const sinu = Math.max(1.05, Math.min(3.5, Number(sinuosity)));
  // Leopold & Wolman (1960) empirical power laws
  const wavelengthM = 10.9 * Math.pow(W, 1.01);
  const radiusCurveM = 2.42 * Math.pow(W, 1.01);
  const beltWidthM = 2.7 * Math.pow(W, 1.10);
  const channelLenPerWaveM = wavelengthM * sinu;
  return { wavelengthM, radiusCurveM, beltWidthM, channelLenPerWaveM };
}
