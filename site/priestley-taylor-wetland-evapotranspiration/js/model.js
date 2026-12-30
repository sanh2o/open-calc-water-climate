export function compute({ tempC = 25, netRadWm2 = 150 } = {}) {
  const T = Math.max(-5, Math.min(48, Number(tempC) || 25));
  const rn = Math.max(20, Number(netRadWm2) || 150);
  // Slope of saturation vapor pressure curve (kPa/C) Tetens derivative
  const es = 0.6108 * Math.exp((17.27 * T) / (T + 237.3));
  const delta = (4098 * es) / Math.pow(T + 237.3, 2);
  const gamma = 0.066; // psychrometric constant kPa/C at sea level
  const radWeight = delta / (delta + gamma);
  const leWm2 = 1.26 * radWeight * rn;
  const etMmDay = (leWm2 * 86400) / 2.45e6;
  return { radWeight, leWm2, etMmDay, etAnnualM: (etMmDay * 365.25) / 1000 };
}
