export function compute({ kMmHr = 13.0, psiMm = 89, dTheta = 0.28, cumFMm = 20 } = {}) {
  const K = Math.max(0.2, Number.isFinite(Number(kMmHr)) ? Number(kMmHr) : 13.0);
  const psi = Math.max(10, Number.isFinite(Number(psiMm)) ? Number(psiMm) : 89);
  const dt = Math.max(0.05, Number.isFinite(Number(dTheta)) ? Number(dTheta) : 0.28);
  const F = Math.max(1, Number.isFinite(Number(cumFMm)) ? Number(cumFMm) : 20);
  const suctionBoost = (psi * dt) / F;
  const rateMmHr = K * (1 + suctionBoost);
  const frontDepthCm = (F / dt) / 10;
  return { rateMmHr, suctionBoost, frontDepthCm };
}
