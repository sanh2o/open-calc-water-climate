export function freeboardClock(c, { slrCmYr = 0.45, wallM = 4.0 } = {}) {
  const relCmYr = c.sink_cm_yr + slrCmYr;
  const yrsToOvertop = (wallM * 100) / Math.max(0.05, relCmYr);
  const sinkSharePct = (c.sink_cm_yr / relCmYr) * 100;
  return { ...c, relCmYr, yrsToOvertop, sinkSharePct };
}
