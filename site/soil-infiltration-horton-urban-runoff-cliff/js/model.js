export function runoffM3s(cCoeff, rainMmHr, areaHa) {
  // Rational formula SI: Q (m^3/s) = C * i(mm/hr) * A(ha) / 360
  return (cCoeff * rainMmHr * areaHa) / 360;
}
export function runoffLitersPerHr(cCoeff, rainMmHr, areaM2) {
  return cCoeff * rainMmHr * areaM2; // 1 mm on 1 m² = 1 liter!
}
