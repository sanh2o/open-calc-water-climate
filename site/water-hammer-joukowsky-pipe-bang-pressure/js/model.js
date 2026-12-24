export function hammerBar(vMs, waveC, rho = 1000) {
  return (rho * waveC * Math.max(0, vMs)) / 1e5;
}
export function safeCloseS(lenM, waveC) {
  return (2 * Math.max(1, lenM)) / Math.max(50, waveC);
}
