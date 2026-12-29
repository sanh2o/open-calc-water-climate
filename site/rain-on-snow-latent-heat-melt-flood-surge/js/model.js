export function compute({ rainMmDay, tempC, windMs, rhPct }) {
  const P = Math.max(0, Number(rainMmDay));
  const Ta = Math.max(0, Number(tempC));
  const U = Math.max(0.2, Number(windMs));
  const rh = Math.max(10, Math.min(100, Number(rhPct))) / 100;
  // Rain sensible heat melt: c_w * Ta * P / L_f = 4.186/334 * Ta * P
  const mRain = (4.186 / 334) * Ta * P;
  // Saturation vapor pressure (Tetens hPa)
  const esTa = 6.1078 * Math.exp((17.27 * Ta) / (Ta + 237.3));
  const ea = esTa * rh;
  const eSnow = 6.1078; // 0 C snow surface
  // USACE bulk aerodynamic sensible & latent condensation melt (mm SWE/day)
  const mSens = 0.25 * U * Ta;
  const mLat = 0.40 * U * Math.max(0, ea - eSnow);
  const meltMmDay = mRain + mSens + mLat;
  const totalRunoffMm = P + meltMmDay;
  const turbShare = meltMmDay > 0 ? (mSens + mLat) / meltMmDay : 0;
  return { mRain, mLat, meltMmDay, totalRunoffMm, turbShare };
}
