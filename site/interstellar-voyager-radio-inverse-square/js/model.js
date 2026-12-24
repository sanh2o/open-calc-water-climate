const C = 299792458, AU_M = 1.495978707e11;
export function fsplDb(au, freqGhz = 8.4) {
  const dM = Math.max(1000, au * AU_M);
  const lam = C / (freqGhz * 1e9);
  return 20 * Math.log10((4 * Math.PI * dM) / lam);
}
export function lightTimeHours(au) {
  return (Math.max(0, au) * AU_M) / C / 3600;
}
export function rxDbw(au, txW = 23, gTx = 48, gRx = 74) {
  return 10 * Math.log10(Math.max(0.1, txW)) + gTx + gRx - fsplDb(au);
}
