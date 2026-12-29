export function compute({ depthM, aggradMmYr, critBeta }) {
  const H = Math.max(1, Number(depthM)); // m bankfull channel depth
  const vA = Math.max(0.5, Number(aggradMmYr)); // mm/yr bed aggradation rate
  const beta = Math.max(0.4, Math.min(1.5, Number(critBeta))); // critical superelevation / H
  const critRiseM = beta * H;
  const avulsionYr = (critRiseM * 1000) / vA;
  const probCentury = 1 - Math.exp(-100 / avulsionYr);
  const risePerCenturyM = (vA * 100) / 1000;
  return { critRiseM, avulsionYr, probCentury, risePerCenturyM };
}
