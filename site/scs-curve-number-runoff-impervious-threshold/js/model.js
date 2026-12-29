export function compute({ rainMm, cn }) {
  const P = Math.max(0, Number(rainMm));
  const CN = Math.max(30, Math.min(99, Number(cn)));
  const S = 25400 / CN - 254; // mm potential maximum retention
  const ia = 0.2 * S; // initial abstraction mm
  const runoffMm = P <= ia ? 0 : Math.pow(P - ia, 2) / (P + 0.8 * S);
  const runoffFrac = P > 0 ? runoffMm / P : 0;
  const infiltratedMm = P - runoffMm;
  return { S, ia, runoffMm, runoffFrac, infiltratedMm };
}
