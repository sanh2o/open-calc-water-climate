export function snowLoadKpa(depthCm, rhoKgM3) {
  return (rhoKgM3 * 9.81 * (depthCm / 100)) / 1000;
}
export function snowKgPerM2(depthCm, rhoKgM3) {
  return rhoKgM3 * (depthCm / 100);
}
export function sweMm(depthCm, rhoKgM3) {
  return snowKgPerM2(depthCm, rhoKgM3); // 1 kg/m² = 1 mm liquid water!
}
