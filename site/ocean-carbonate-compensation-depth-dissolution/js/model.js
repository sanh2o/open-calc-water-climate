export function compute({ depthKm, surfaceOmega, scaleDepthKm }) {
  const z = Math.max(0.1, Number(depthKm)); // km
  const om0 = Math.max(1.1, Number(surfaceOmega));
  const H = Math.max(0.8, Number(scaleDepthKm)); // e-folding scale km
  const omega = om0 * Math.exp(-z / H);
  const satHorizonKm = H * Math.log(om0); // depth where Omega = 1
  const ccdOmega = 1 - Math.cbrt(0.15); // ~0.4687 where Keir dissolution matches rain flux (~15%/day)
  const ccdKm = H * Math.log(om0 / ccdOmega);
  const dissRatePctDay = omega < 1 ? 100 * Math.pow(1 - omega, 3) : 0;
  return { omega, satHorizonKm, ccdKm, dissRatePctDay };
}
