export function compute({ curlExp = 2.0, latDeg = 35 } = {}) {
  const curl = Math.max(0.2, Number.isFinite(Number(curlExp)) ? Number(curlExp) : 2.0) * 1e-7; // N/m^3
  const lat = Math.max(8, Math.min(89, Number.isFinite(Number(latDeg)) ? Number(latDeg) : 35)) * Math.PI / 180;
  const rho = 1025;
  const f = 2 * 7.2921e-5 * Math.sin(lat);
  const wMs = curl / (rho * f);
  const wUmS = wMs * 1e6;
  const mPerYear = wMs * 365.25 * 86400;
  return { wUmS, mPerYear, daysFor100m: (100 / mPerYear) * 365.25, fMicro: f * 1e5 };
}
