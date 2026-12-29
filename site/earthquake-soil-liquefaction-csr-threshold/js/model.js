export function compute({ pgaG, depthM, waterTableM, n160 }) {
  const pga = Math.max(0.02, Number(pgaG)); // peak ground acceleration in g
  const z = Math.max(1.5, Number(depthM)); // m depth of sand layer
  const zw = Math.max(0, Math.min(z, Number(waterTableM))); // m water table depth
  const N = Math.max(2, Math.min(35, Number(n160))); // clean-sand corrected SPT (N1)60
  const sigmaV = 17.0 * zw + 19.5 * (z - zw); // kPa total vertical stress
  const poreU = 9.81 * (z - zw); // kPa hydrostatic pore pressure
  const sigmaVeff = Math.max(10, sigmaV - poreU); // kPa effective stress
  const rd = Math.max(0.5, 1.0 - 0.012 * z); // stress reduction factor
  const csr = 0.65 * pga * (sigmaV / sigmaVeff) * rd;
  // Youd et al. (2001) NCEER clean-sand CRR (M=7.5)
  const crr = N >= 30 ? 0.60 : (1 / (34 - N) + N / 135 + 50 / Math.pow(10 * N + 45, 2) - 1 / 200);
  const fs = crr / csr;
  return { csr, crr, fs, stressRatio: sigmaV / sigmaVeff };
}
