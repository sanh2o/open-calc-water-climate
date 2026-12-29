export function compute({ latDeg, tiltDeg }) {
  const phi = (Math.max(0, Math.min(89.9, Number(latDeg))) * Math.PI) / 180;
  const eps = (Math.max(0, Math.min(45, Number(tiltDeg))) * Math.PI) / 180;
  const S0 = 1361;
  // Exact daily-average TOA insolation at summer solstice (declination = eps):
  // cos(H0) = -tan(phi)*tan(eps), clamped to [-1, 1] (midnight sun => H0 = pi)
  const x = -Math.tan(phi) * Math.tan(eps);
  const H0 = x <= -1 ? Math.PI : (x >= 1 ? 0 : Math.acos(x));
  const dailyWm2 = (S0 / Math.PI) * (H0 * Math.sin(phi) * Math.sin(eps) + Math.cos(phi) * Math.cos(eps) * Math.sin(H0));
  const daylightHrs = (24 * H0) / Math.PI;
  // Compare to 22.1 deg baseline at same latitude
  const epsMin = (22.1 * Math.PI) / 180;
  const xMin = -Math.tan(phi) * Math.tan(epsMin);
  const Hmin = xMin <= -1 ? Math.PI : (xMin >= 1 ? 0 : Math.acos(xMin));
  const baseWm2 = (S0 / Math.PI) * (Hmin * Math.sin(phi) * Math.sin(epsMin) + Math.cos(phi) * Math.cos(epsMin) * Math.sin(Hmin));
  const deltaVsMinWm2 = dailyWm2 - baseWm2;
  return { dailyWm2, daylightHrs, deltaVsMinWm2 };
}
