export function compute({ logK = -7, headM = 20, baseM = 60 } = {}) {
  const K = Math.pow(10, Math.max(-10, Math.min(-3, Number(logK) || -7)));
  const H = Math.max(2, Number(headM) || 20);
  const L = Math.max(10, Number(baseM) || 60);
  // q (m3/s per meter width) = K * H^2 / (2 * L)
  const qM3sPerM = (K * H * H) / (2 * L);
  const qM3DayPerM = qM3sPerM * 86400;
  const dam500mDay = qM3DayPerM * 500;
  const gradAvg = H / L;
  return { qM3DayPerM, dam500mDay, gradAvg, permScale: K * 1e7 };
}
