export function compute({ lengthM = 2000, slopePct = 3.0 } = {}) {
  const L = Math.max(50, Number(lengthM) || 2000); // meters
  const S = Math.max(0.001, (Number(slopePct) || 3) / 100); // m/m
  const tcMin = 0.0195 * Math.pow(L, 0.77) * Math.pow(S, -0.385);
  const avgVelMs = L / (tcMin * 60);
  const dropM = L * S;
  return { tcMin, tcHr: tcMin / 60, avgVelMs, dropM };
}
