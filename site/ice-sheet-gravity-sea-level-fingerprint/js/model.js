export function compute({ gmslCm, distDeg, elasticBoost }) {
  const gmsl = Math.max(1, Number(gmslCm)); // cm global mean sea-level equivalent
  const deg = Math.max(3, Math.min(180, Number(distDeg)));
  const k = Math.max(0.25, Math.min(0.65, Number(elasticBoost))); // gravity (~0.28) + elastic uplift (~0.22)
  const rad = (deg * Math.PI) / 180;
  const s = Math.sqrt(Math.pow(Math.sin(rad / 2), 2) + 0.0025); // finite ice-cap smoothing
  const fingerprint = 1 + k * (1 - 0.5 / s);
  const localSlCm = gmsl * fingerprint;
  const excessPct = fingerprint - 1;
  const distKm = deg * 111.195;
  return { fingerprint, localSlCm, excessPct, distKm };
}
