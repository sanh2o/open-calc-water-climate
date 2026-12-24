export function moonPerigeeKm(myrFuture, rateCmYr = 3.82) {
  return 363300 + (rateCmYr * 10) * Math.max(0, myrFuture);
}
export function moonAngularArcmin(distKm) {
  return (3474.8 / Math.max(50000, distKm)) * (180 / Math.PI) * 60;
}
export function yearsToLastTotalityMyr(rateCmYr = 3.82, sunMinArcmin = 31.46) {
  const maxDistKm = (3474.8 / (sunMinArcmin / 60 * (Math.PI / 180)));
  return Math.max(0, (maxDistKm - 363300) / (rateCmYr * 10));
}
