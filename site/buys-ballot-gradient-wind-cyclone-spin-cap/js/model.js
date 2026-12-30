export function compute({ latDeg = 45, radiusKm = 500 } = {}) {
  const lat = Math.max(5, Math.min(89, Number.isFinite(Number(latDeg)) ? Number(latDeg) : 45)) * Math.PI / 180;
  const R = Math.max(50, Number.isFinite(Number(radiusKm)) ? Number(radiusKm) : 500) * 1000;
  const f = 2 * 7.2921e-5 * Math.sin(lat);
  // Exact anticyclonic gradient-wind ceiling: v_max = f * R / 2 (beyond this, pressure cannot balance centrifugal!)
  const vMaxMs = (f * R) / 2;
  const vMaxKph = vMaxMs * 3.6;
  const vGeoCapKph = (vMaxMs / 2) * 3.6; // corresponding geostrophic limit f*R/4
  return { vMaxMs, vMaxKph, vGeoCapKph, coriolisMicro: f * 1e4 };
}
