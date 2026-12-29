export function compute({ precipMm, petMm, omega }) {
  const P = Math.max(50, Number(precipMm));
  const PET = Math.max(50, Number(petMm));
  const w = Math.max(1.2, Number(omega));
  const aridity = PET / P; // Budyko aridity index phi
  const etRatio = 1 + aridity - Math.pow(1 + Math.pow(aridity, w), 1 / w); // Fu (1981)
  const runoffRatio = Math.max(0, 1 - etRatio);
  const runoffMm = P * runoffRatio;
  const etMm = P * etRatio;
  return { aridity, etRatio, runoffRatio, runoffMm, etMm };
}
