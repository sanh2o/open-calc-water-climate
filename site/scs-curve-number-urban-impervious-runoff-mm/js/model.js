export function compute({ rainMm = 100, cn = 80 } = {}) {
  const P = Math.max(0, Number(rainMm) || 100);
  const c = Math.max(30, Math.min(99, Number(cn) || 80));
  const sMm = 25400 / c - 254;
  const iaMm = 0.2 * sMm; // initial abstraction
  const runoffMm = P > iaMm ? Math.pow(P - iaMm, 2) / (P + 0.8 * sMm) : 0;
  const absorbedMm = Math.max(0, P - runoffMm);
  const runoffPct = P > 0 ? (runoffMm / P) * 100 : 0;
  return { sMm, iaMm, runoffMm, absorbedMm, runoffPct };
}
