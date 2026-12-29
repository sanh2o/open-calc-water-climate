export function compute({ seaTempC, rhPct, ridgeKm, windwardMm }) {
  const T0 = Number(seaTempC);
  const rh = Math.max(20, Math.min(99, Number(rhPct))) / 100;
  const H = Math.max(0.1, Number(ridgeKm)); // km
  const Pwind = Math.max(100, Number(windwardMm));
  const es = (T) => 6.1078 * Math.exp((17.27 * T) / (T + 237.3));
  const p0 = 1013.25;
  const e0 = es(T0) * rh;
  const q0 = (0.622 * e0) / (p0 - e0); // kg/kg mixing ratio
  const lnRatio = Math.log(e0 / 6.1078);
  const td0 = (237.3 * lnRatio) / (17.27 - lnRatio);
  const zLcl = Math.max(0, 0.125 * (T0 - td0)); // km
  let tCrest, qCrest;
  if (H <= zLcl) {
    tCrest = T0 - 9.8 * H;
    qCrest = q0;
  } else {
    const tLcl = T0 - 9.8 * zLcl;
    tCrest = tLcl - 5.5 * (H - zLcl);
    const pCrest = p0 * Math.exp(-H / 8.4);
    const eSatCrest = es(tCrest);
    qCrest = Math.min(q0, (0.622 * eSatCrest) / Math.max(50, pCrest - eSatCrest));
  }
  const remainFrac = q0 > 0 ? qCrest / q0 : 1;
  const wrungFrac = 1 - remainFrac;
  const leeTempC = tCrest + 9.8 * H; // dry adiabatic descent back to base
  const eLee = (qCrest * p0) / (0.622 + qCrest);
  const leeRh = Math.min(1, eLee / es(leeTempC));
  const leeMm = Pwind * Math.pow(remainFrac, 2.2);
  return { wrungFrac, leeTempC, leeRh, leeMm };
}
