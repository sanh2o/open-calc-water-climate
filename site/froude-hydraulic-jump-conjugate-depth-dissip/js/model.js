export function compute({ y1M = 1.0, fr1 = 6.0 } = {}) {
  const y1 = Math.max(0.2, Number.isFinite(Number(y1M)) ? Number(y1M) : 1.0);
  const fr = Math.max(1.01, Math.min(15, Number.isFinite(Number(fr1)) ? Number(fr1) : 6.0));
  const y2 = 0.5 * y1 * (Math.sqrt(1 + 8 * fr * fr) - 1);
  const headLossM = Math.pow(y2 - y1, 3) / (4 * y1 * y2);
  const e1 = y1 + (fr * fr * y1) / 2;
  const lossPct = (headLossM / e1) * 100;
  return { y2M: y2, ratio: y2 / y1, headLossM, lossPct };
}
