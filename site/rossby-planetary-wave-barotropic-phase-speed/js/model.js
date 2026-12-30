export function compute({ jetMs, wavenum, latDeg }) {
  const U = Math.max(5, Number(jetMs));
  const n = Math.max(2, Math.round(Number(wavenum)));
  const phi = (Math.max(20, Math.min(70, Number(latDeg))) * Math.PI) / 180;
  const Re = 6.371e6; // m
  const omega = 7.2921e-5; // rad/s
  const beta = (2 * omega * Math.cos(phi)) / Re;
  const circM = 2 * Math.PI * Re * Math.cos(phi);
  const wavelengthKm = (circM / n) / 1000;
  const k = (2 * Math.PI * n) / circM;
  const phaseSpeedMs = U - beta / (k * k);
  const statWavenum = Math.sqrt(beta / U) * Re * Math.cos(phi);
  return { wavelengthKm, phaseSpeedMs, statWavenum, absSpeed: Math.abs(phaseSpeedMs) };
}
