export function compute({ depth1M, vel1Ms, widthM }) {
  const y1 = Math.max(0.002, Number(depth1M));
  const v1 = Math.max(0.1, Number(vel1Ms));
  const B = Math.max(0.05, Number(widthM));
  const g = 9.81;
  const fr1 = v1 / Math.sqrt(g * y1);
  const y2 = fr1 > 1 ? 0.5 * y1 * (Math.sqrt(1 + 8 * fr1 * fr1) - 1) : y1;
  const e1 = y1 + (v1 * v1) / (2 * g);
  const headLossM = fr1 > 1 ? Math.pow(y2 - y1, 3) / (4 * y1 * y2) : 0;
  const lossFrac = e1 > 0 ? headLossM / e1 : 0;
  const qM3s = B * y1 * v1;
  const powerMw = (1000 * g * qM3s * headLossM) / 1e6;
  return { fr1, y2, headLossM, lossFrac, powerMw };
}
