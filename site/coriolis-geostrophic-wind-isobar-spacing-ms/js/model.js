export function compute({ dpHpa = 4, distKm = 200, latDeg = 45 } = {}) {
  const dp = Math.max(0.5, Number.isFinite(Number(dpHpa)) ? Number(dpHpa) : 4) * 100; // Pa
  const dx = Math.max(20, Number.isFinite(Number(distKm)) ? Number(distKm) : 200) * 1000; // m
  const lat = Math.max(10, Math.min(89, Number.isFinite(Number(latDeg)) ? Number(latDeg) : 45)) * Math.PI / 180;
  const omega = 7.2921e-5;
  const f = 2 * omega * Math.sin(lat);
  const rho = 1.225;
  const vMs = dp / (rho * f * dx);
  return { vMs, vKph: vMs * 3.6, coriolisF: f * 1e4, gradHpaPer100: (dp / 100) / (dx / 100000) };
}
