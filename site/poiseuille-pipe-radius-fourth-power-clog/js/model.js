export function flowRemain(clogPct) {
  const f = Math.max(0.05, 1 - clogPct / 100);
  return Math.pow(f, 4);
}
export function pressureMult(clogPct) {
  return 1 / flowRemain(clogPct);
}
