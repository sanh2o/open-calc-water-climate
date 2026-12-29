export function compute({ pumpM3d, transM2d, radInfM, distM }) {
  const Q = Math.max(10, Number(pumpM3d));
  const T = Math.max(5, Number(transM2d));
  const R = Math.max(50, Number(radInfM));
  const r = Math.max(0.2, Number(distM));
  const rw = 0.15; // 15 cm borewell casing radius
  const coeff = Q / (2 * Math.PI * T);
  const selfDrawM = coeff * Math.log(R / rw);
  const neighDrawM = r >= R ? 0 : coeff * Math.log(R / r);
  const pctSelf = selfDrawM > 0 ? neighDrawM / selfDrawM : 0;
  return { selfDrawM, neighDrawM, pctSelf };
}
