export function manningVelocity(widthM, depthM, slope, n) {
  const area = widthM * depthM;
  const perim = widthM + 2 * depthM;
  const rh = area / Math.max(0.01, perim);
  return (Math.pow(rh, 2 / 3) * Math.sqrt(Math.max(1e-6, slope))) / Math.max(0.005, n);
}
export function manningDischarge(widthM, depthM, slope, n) {
  return widthM * depthM * manningVelocity(widthM, depthM, slope, n);
}
