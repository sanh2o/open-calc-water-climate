export function compute({ wellRadiusM, kMday, drawdownM }) {
  const rw = Math.max(0.03, Number(wellRadiusM));
  const K = Math.max(0.5, Number(kMday));
  const h0 = 20; // m saturated thickness
  const s = Math.max(0.5, Math.min(15, Number(drawdownM)));
  const hw = h0 - s;
  const R = 300; // radius of influence (m)
  const qM3d = (Math.PI * K * (h0 * h0 - hw * hw)) / Math.log(R / rw);
  const lps = (qM3d * 1000) / 86400;
  return { qM3d, lps, specCap: qM3d / s, logTerm: Math.log(R / rw) };
}
