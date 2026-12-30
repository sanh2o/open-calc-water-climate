export function compute({ prismFrac, returnPct, tideHr }) {
  const pv = Math.max(0.02, Math.min(0.9, Number(prismFrac)));
  const b = Math.max(0, Math.min(0.95, Number(returnPct) / 100));
  const T = Math.max(6, Number(tideHr));
  const flushCycles = 1 / (pv * (1 - b));
  const flushDays = (flushCycles * T) / 24;
  // Half-life (50% concentration remaining) = ln(2) * flushDays
  const halfLifeDays = Math.LN2 * flushDays;
  const pctLeftAfter5Days = Math.exp(-5 / flushDays) * 100;
  return { flushCycles, flushDays, halfLifeDays, pctLeftAfter5Days };
}
