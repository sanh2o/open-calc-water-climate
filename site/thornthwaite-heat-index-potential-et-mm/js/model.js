export function compute({ tempC = 20, heatIdx = 80, daylightHr = 12 } = {}) {
  const T = Math.max(0, Math.min(40, Number.isFinite(Number(tempC)) ? Number(tempC) : 20));
  const I = Math.max(20, Math.min(180, Number.isFinite(Number(heatIdx)) ? Number(heatIdx) : 80));
  const dh = Math.max(8, Math.min(16, Number.isFinite(Number(daylightHr)) ? Number(daylightHr) : 12));
  const a = 6.75e-7 * I*I*I - 7.71e-5 * I*I + 1.792e-2 * I + 0.49239;
  const rawPet = T <= 0 ? 0 : 16 * Math.pow((10 * T) / I, a);
  const adjPetMm = rawPet * (dh / 12);
  return { adjPetMm, rawPet, expA: a, mmPerDay: adjPetMm / 30 };
}
