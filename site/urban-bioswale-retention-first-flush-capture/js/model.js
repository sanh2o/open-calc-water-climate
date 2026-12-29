export function compute({ catchM2, swalePct, depthCm, infilMmHr, rainMm }) {
  const A = Math.max(50, Number(catchM2));
  const f = Math.max(0.5, Math.min(30, Number(swalePct))) / 100;
  const dM = Math.max(0.05, Number(depthCm) / 100);
  const kM = Math.max(0, Number(infilMmHr) / 1000); // m per 1h storm
  const P = Math.max(1, Number(rainMm)) / 1000;
  const swaleM2 = A * f;
  // Runoff from 90%-efficient paved area + direct rain on swale
  const inflowM3 = P * ((A - swaleM2) * 0.90 + swaleM2);
  const capacityM3 = swaleM2 * (dM + kM);
  const capturedM3 = Math.min(inflowM3, capacityM3);
  const capturePct = inflowM3 > 0 ? capturedM3 / inflowM3 : 1;
  const overflowM3 = Math.max(0, inflowM3 - capacityM3);
  return { swaleM2, inflowM3, capacityM3, capturePct, overflowM3 };
}
