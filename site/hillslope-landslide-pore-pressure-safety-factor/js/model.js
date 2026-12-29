export function compute({ slopeDeg, soilDepthM, satRatio, cohesionKpa, frictionDeg }) {
  const beta = (Math.max(5, Math.min(75, Number(slopeDeg))) * Math.PI) / 180;
  const z = Math.max(0.3, Number(soilDepthM));
  const m = Math.max(0, Math.min(1, Number(satRatio)));
  const c = Math.max(0, Number(cohesionKpa)); // kPa
  const phi = (Math.max(10, Math.min(50, Number(frictionDeg))) * Math.PI) / 180;
  const gammaS = 19.0; // kN/m^3 saturated soil unit weight
  const gammaW = 9.81; // kN/m^3 water unit weight
  const cohTerm = c / (gammaS * z * Math.sin(beta) * Math.cos(beta));
  const fricRatio = Math.tan(phi) / Math.tan(beta);
  const dryFs = cohTerm + fricRatio;
  const fs = cohTerm + ((gammaS - m * gammaW) / gammaS) * fricRatio;
  const poreDropFrac = dryFs > 0 ? (dryFs - fs) / dryFs : 0;
  // Critical saturation m* where FS = 1.0
  const critSat = fricRatio > 0 ? ((cohTerm + fricRatio - 1) * gammaS) / (gammaW * fricRatio) : 0;
  return { fs, dryFs, poreDropFrac, critSat: Math.max(0, Math.min(1.5, critSat)) };
}
