export function elaRiseMeters(deltaTC, lapseCPerKm = 6.5) {
  return (deltaTC / Math.max(2, lapseCPerKm)) * 1000;
}
export function remainingAccAreaPct(deltaTC, elaM = 4800, peakM = 5800, lapseCPerKm = 6.5) {
  // Stylized triangular hypsometry: fraction of mountain zone above new ELA
  const newEla = elaM + elaRiseMeters(deltaTC, lapseCPerKm);
  if (newEla >= peakM) return 0;
  if (newEla <= elaM) return 100;
  const f = (peakM - newEla) / (peakM - elaM);
  return Math.max(0, Math.min(100, f * 100));
}
