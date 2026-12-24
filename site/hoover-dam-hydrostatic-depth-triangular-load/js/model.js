export function baseMPa(hM) {
  return (1000 * 9.81 * Math.max(0, hM)) / 1e6;
}
export function thrustMNm(hM) {
  const h = Math.max(0, hM);
  return (0.5 * 1000 * 9.81 * h * h) / 1e6;
}
export function torqueMNmPerM(hM) {
  const h = Math.max(0, hM);
  return (1000 * 9.81 * h * h * h) / (6 * 1e6);
}
