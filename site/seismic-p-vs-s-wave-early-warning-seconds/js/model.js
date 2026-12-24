export function psLeadSec(distKm, vp = 6.0, vs = 3.5) {
  return Math.max(0, distKm) * (1 / vs - 1 / vp);
}
export function netAlertSec(distKm, latencyS = 4) {
  return Math.max(0, psLeadSec(distKm) - latencyS);
}
