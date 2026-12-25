export function ekmanSpeedRatio(zOverD) {
  return Math.exp(-Math.PI * zOverD);
}
export function ekmanAngleDeg(zOverD, northHem = true) {
  // 0 deg = wind direction; + = clockwise (right in NH)
  const a = 45 + 180 * zOverD;
  return northHem ? a : -a;
}
export function ekmanTransportM2S(windMs, latDeg) {
  const rhoAir = 1.225, cd = 0.0013, rhoWater = 1025;
  const tau = rhoAir * cd * windMs * windMs;
  const f = 2 * 7.2921e-5 * Math.sin((Math.max(5, Math.abs(latDeg)) * Math.PI) / 180);
  return tau / (rhoWater * f); // m^3/s per meter of coast
}
