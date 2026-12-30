export function compute({ bowen = 0.4, netRadWm2 = 400 } = {}) {
  const b = Math.max(0.05, Number(bowen) || 0.4);
  const rn = Math.max(50, Number(netRadWm2) || 400);
  // H + LE = Rn, H/LE = beta => LE = Rn / (1 + beta), H = Rn * beta / (1 + beta)
  const leWm2 = rn / (1 + b);
  const hWm2 = rn - leWm2;
  const evapMmDay = (leWm2 * 86400) / 2.45e6;
  return { hWm2, leWm2, evapFracPct: (leWm2 / rn) * 100, evapMmDay };
}
