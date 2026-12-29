export function compute({ wtDepthCm, slopeTPer10Cm, areaHa }) {
  const wt = Math.max(0, Number(wtDepthCm)); // cm below peat surface
  const slope = Math.max(1, Number(slopeTPer10Cm)); // t CO2 / ha / yr per 10 cm
  const area = Math.max(1, Number(areaHa)); // hectares
  const co2PerHaYr = slope * (wt / 10);
  const totalCo2Yr = co2PerHaYr * area;
  const subsidenceCmYr = 0.09 * wt * (slope / 9.1); // ~7.2 cm/yr at 80 cm tropical
  const carsEquivPerHa = co2PerHaYr / 4.6; // EPA avg car ~4.6 t CO2/yr
  return { co2PerHaYr, totalCo2Yr, subsidenceCmYr, carsEquivPerHa };
}
