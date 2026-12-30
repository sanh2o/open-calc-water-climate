export function compute({ tMeanC = -17, pBot = 1000, pTop = 500 } = {}) {
  const T = (Number.isFinite(Number(tMeanC)) ? Number(tMeanC) : -17) + 273.15;
  const p1 = Math.max(200, Number.isFinite(Number(pBot)) ? Number(pBot) : 1000);
  const p2 = Math.max(50, Math.min(p1 - 50, Number.isFinite(Number(pTop)) ? Number(pTop) : 500));
  const Rd = 287.05, g = 9.80665;
  const scaleHeightM = (Rd * T) / g;
  const thickM = scaleHeightM * Math.log(p1 / p2);
  const baseZeroM = ((Rd * 273.15) / g) * Math.log(p1 / p2);
  return { thickM, scaleHeightM, deltaVs0M: thickM - baseZeroM, thickKm: thickM / 1000 };
}
