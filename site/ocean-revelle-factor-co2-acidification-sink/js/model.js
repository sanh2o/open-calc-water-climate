export function compute({ co2Ppm }) {
  const p = Math.max(180, Math.min(2000, Number(co2Ppm)));
  // Smooth empirical carbonate-system fit for tropical/mid-lat surface ocean (T~18C, Alk~2300 uM):
  // At 280 ppm: pH~8.18, R~9.0; at 425 ppm: pH~8.04, R~11.0; at 800 ppm: pH~7.81, R~14.6
  const ph = 8.18 - 0.81 * Math.log10(p / 280);
  const revelleR = 9.0 + 12.2 * Math.log10(p / 280);
  const relAcidity = Math.pow(10, 8.18 - ph); // [H+] / [H+]_1850
  const sinkCapacityPct = 9.0 / revelleR; // relative buffer capacity vs 1850
  return { ph, revelleR, relAcidity, sinkCapacityPct };
}
