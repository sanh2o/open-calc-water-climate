export function kwhPerM3(headM, eff = 0.42) {
  // rho*g = 9810 N/m3 -> 1 m3 * h m = 9810*h J = h / 366.97 kWh thermal
  return (9810 * headM) / (3.6e6 * eff);
}
export function pumpingTrend(st, { years = 10, eff = 0.42, subsidyRs = 6.0 } = {}) {
  const eNow = kwhPerM3(st.depth_m, eff);
  const futureDepth = st.depth_m + st.drop_m_yr * years;
  const eFuture = kwhPerM3(futureDepth, eff);
  const extraTwhYr = ((eFuture - eNow) * st.vol_bcm_yr * 1e9) / 1e9;
  const extraSubCrYr = (extraTwhYr * 1e9 * subsidyRs) / 1e7;
  const baseSubCrYr = (eNow * st.vol_bcm_yr * 1e9 * subsidyRs) / 1e7;
  return { ...st, eNow, futureDepth, eFuture, extraTwhYr, baseSubCrYr, extraSubCrYr, pctJump: ((eFuture - eNow) / eNow) * 100 };
}
export function summarizeStates(states, opts = {}) {
  return states.map((s) => pumpingTrend(s, opts));
}
