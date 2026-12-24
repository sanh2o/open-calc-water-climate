export function karstYears(heightM, rateMmYr = 0.05) {
  return (Math.max(0, heightM) * 1000) / Math.max(0.005, rateMmYr);
}
