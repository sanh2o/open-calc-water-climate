export function remainingDipM(years, d0 = 300, tau = 3500) {
  return d0 * Math.exp(-Math.max(0, years) / tau);
}
export function reboundMmYr(years, d0 = 300, tau = 3500) {
  return (remainingDipM(years, d0, tau) / tau) * 1000;
}
