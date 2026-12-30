export function compute({ kHr, weightX, dtHr }) {
  const K = Math.max(2, Number(kHr));
  const X = Math.max(0, Math.min(0.5, Number(weightX)));
  const dt = Math.max(1, Number(dtHr));
  const D = K - K * X + 0.5 * dt;
  const c0 = (-K * X + 0.5 * dt) / D;
  const c1 = (K * X + 0.5 * dt) / D;
  const c2 = (K - K * X - 0.5 * dt) / D;
  const stable = (dt >= 2 * K * X && dt <= 2 * K * (1 - X)) ? 1 : 0;
  // Rough single-step peak damping ratio for triangular pulse proxy
  const attenFrac = Math.min(1, c0 + c1 * 0.85 + c2 * 0.55);
  return { c0, c1, c2, sumC: c0 + c1 + c2, stable, attenPct: attenFrac * 100 };
}
