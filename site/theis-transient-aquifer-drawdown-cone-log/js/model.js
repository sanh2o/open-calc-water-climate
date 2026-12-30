function wellFuncW(u) {
  if (u <= 0) return 0;
  if (u < 1) {
    // Accurate series for E1(u) = -gamma - ln(u) + sum (-1)^(k+1) u^k/(k*k!)
    let sum = -0.5772156649 - Math.log(u);
    let term = u;
    for (let k = 1; k <= 30; k++) {
      if (k > 1) term *= -u * (k - 1) / (k * k);
      sum += term;
      if (Math.abs(term) < 1e-12) break;
    }
    return Math.max(0, sum);
  }
  // Asymptotic approximation for large u
  return Math.exp(-u) / (u + 1);
}
export function compute({ pumpM3d, distM, days }) {
  const Q = Math.max(100, Number(pumpM3d));
  const r = Math.max(1, Number(distM));
  const t = Math.max(1, Number(days));
  const T = 200; // transmissivity m2/day (typical sandy confined aquifer)
  const S = 1e-4; // confined storativity
  const u = (r * r * S) / (4 * T * t);
  const Wu = wellFuncW(u);
  const drawdownM = (Q / (4 * Math.PI * T)) * Wu;
  return { u, wellW: Wu, drawdownM, radiusKm: r / 1000 };
}
