export function veiKm3(vei) {
  return Math.pow(10, vei - 5);
}
export function veiCubeKm(vei) {
  return Math.cbrt(veiKm3(vei));
}
