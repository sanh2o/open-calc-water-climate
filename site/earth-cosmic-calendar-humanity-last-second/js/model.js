export function secBeforeMidnight(yearsAgo, earthAge = 4.54e9) {
  return (Math.max(0, yearsAgo) / earthAge) * (365.25 * 86400);
}
export function daysBeforeMidnight(yearsAgo, earthAge = 4.54e9) {
  return secBeforeMidnight(yearsAgo, earthAge) / 86400;
}
