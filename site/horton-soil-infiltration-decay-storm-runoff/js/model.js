export function compute({ timeHr = 1.0, f0 = 80, fc = 10, decayK = 2.0 } = {}) {
  const t = Math.max(0, Number.isFinite(Number(timeHr)) ? Number(timeHr) : 1.0);
  const start = Math.max(10, Number.isFinite(Number(f0)) ? Number(f0) : 80);
  const end = Math.max(2, Math.min(start, Number.isFinite(Number(fc)) ? Number(fc) : 10));
  const k = Math.max(0.2, Number.isFinite(Number(decayK)) ? Number(decayK) : 2.0);
  const rateMmHr = end + (start - end) * Math.exp(-k * t);
  const cumMm = end * t + ((start - end) / k) * (1 - Math.exp(-k * t));
  const runoffAt100 = Math.max(0, 100 - rateMmHr);
  return { rateMmHr, cumMm, runoffAt100 };
}
