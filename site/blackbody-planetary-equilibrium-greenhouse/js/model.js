export function compute({ solarWm2, albedo, ghLiftC }) {
  const S = Math.max(50, Number(solarWm2));
  const a = Math.max(0.01, Math.min(0.95, Number(albedo)));
  const gh = Number(ghLiftC);
  const sigma = 5.670374419e-8;
  const absorbedWm2 = (S * (1 - a)) / 4;
  const tEqK = Math.pow(absorbedWm2 / sigma, 0.25);
  const tEqC = tEqK - 273.15;
  const tSurfC = tEqC + gh;
  return { absorbedWm2, tEqK, tEqC, tSurfC };
}
