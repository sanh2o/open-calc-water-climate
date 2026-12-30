export function compute({ diameterMm, roughnessMm, flowLps }) {
  const D = Math.max(0.1, Number(diameterMm) / 1000); // m
  const eps = Math.max(0.001, Number(roughnessMm)) / 1000; // m
  const Q = Math.max(10, Number(flowLps)) / 1000; // m3/s
  const L = 1000; // 1 km main
  const nu = 1.004e-6; // water kinematic viscosity m2/s
  const area = (Math.PI * D * D) / 4;
  const v = Q / area;
  const Re = (v * D) / nu;
  // Exact Swamee-Jain turbulent friction factor
  const f = 0.25 / Math.pow(Math.log10(eps / (3.7 * D) + 5.74 / Math.pow(Re, 0.9)), 2);
  const headLossM = f * (L / D) * (v * v) / (2 * 9.80665);
  const pumpKw = (1000 * 9.80665 * Q * headLossM) / (1000 * 0.72); // 72% wire-to-water eff
  const mwhPerYr = (pumpKw * 8760) / 1000;
  return { velocityMs: v, frictionF: f, headLossM, pumpKw, mwhPerYr };
}
