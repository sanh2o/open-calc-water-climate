export function horizonKm(heightM, refract = true) {
  const geo = Math.sqrt(2 * 6371 * (Math.max(0, heightM) / 1000));
  return refract ? geo * 1.081 : geo;
}
export function totalRangeKm(lampM, eyeM = 5) {
  return horizonKm(lampM, true) + horizonKm(eyeM, true);
}
