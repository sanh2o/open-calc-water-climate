export function compute({ surfTempC, botTempC, depthM, epiFrac }) {
  const Ts = Math.max(4, Number(surfTempC));
  const Tb = Math.max(4, Math.min(Ts, Number(botTempC)));
  const H = Math.max(2, Number(depthM)); // m total lake depth
  const f = Math.max(0.1, Math.min(0.8, Number(epiFrac))); // epilimnion thickness fraction
  const rho = (T) => 1000 * (1 - 6.8e-6 * Math.pow(T - 3.98, 2)); // kg/m^3 near 4 C peak
  const rhoS = rho(Ts);
  const rhoB = rho(Tb);
  const deltaRho = Math.max(0, rhoB - rhoS); // kg/m^3
  const h1 = f * H, h2 = (1 - f) * H;
  const schmidtJm2 = 0.5 * 9.81 * deltaRho * h1 * h2; // exact 2-layer mixing work J/m^2
  const deltaT = Ts - Tb;
  const stabPerDeg = deltaT > 0.01 ? schmidtJm2 / deltaT : 0;
  return { deltaRho, schmidtJm2, deltaT, stabPerDeg };
}
