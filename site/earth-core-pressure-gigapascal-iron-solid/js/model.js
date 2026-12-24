export function premGpa(depthKm) {
  const pts = [[0, 0], [35, 1.0], [410, 13.4], [670, 23.8], [2891, 136], [5150, 329], [6371, 364]];
  if (depthKm <= 0) return 0;
  if (depthKm >= 6371) return 364;
  for (let i = 0; i < pts.length - 1; i++) {
    const [d0, p0] = pts[i], [d1, p1] = pts[i + 1];
    if (depthKm >= d0 && depthKm <= d1) return p0 + (p1 - p0) * ((depthKm - d0) / (d1 - d0));
  }
  return 364;
}
export function gpaToMatm(gpa) { return gpa * 9869.23 / 1e6; }
