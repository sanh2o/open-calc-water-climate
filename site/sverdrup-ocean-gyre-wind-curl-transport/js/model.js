export function compute({ windStressDiffNm2, gyreHeightKm, basinWidthKm, latDeg }) {
  const dTau = Math.max(0.01, Number(windStressDiffNm2)); // N/m^2 trade-to-westerly stress diff
  const Ly = Math.max(500, Number(gyreHeightKm)) * 1000; // m
  const Lx = Math.max(500, Number(basinWidthKm)) * 1000; // m
  const phi = (Math.max(5, Math.min(75, Number(latDeg))) * Math.PI) / 180;
  const omega = 7.2921e-5, Re = 6.371e6, rhoW = 1025;
  const beta = (2 * omega * Math.cos(phi)) / Re; // m^-1 s^-1
  const curlTau = dTau / Ly; // N/m^3
  const transportM3s = (curlTau * Lx) / (rhoW * beta);
  const transportSv = transportM3s / 1e6; // 1 Sv = 10^6 m^3/s
  const amazons = transportSv / 0.21; // Amazon mean discharge ~0.21 Sv
  const heatPw = transportSv * 0.04; // rough ~0.04 PW per Sv at 10 C delta-T
  return { betaE11: beta * 1e11, transportSv, amazons, heatPw };
}
