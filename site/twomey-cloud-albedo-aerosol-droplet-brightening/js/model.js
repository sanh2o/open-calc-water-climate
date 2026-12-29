export function compute({ lwpGm2, dropCm3, thickM }) {
  const lwp = Math.max(10, Number(lwpGm2)) * 1e-3; // kg/m^2
  const nd = Math.max(5, Number(dropCm3)) * 1e6; // droplets/m^3
  const H = Math.max(50, Number(thickM)); // m
  const rhoW = 1000;
  const qL = lwp / H; // kg/m^3 liquid water content
  const rvM = Math.cbrt((3 * qL) / (4 * Math.PI * rhoW * nd));
  const reM = 1.08 * rvM; // effective radius ~1.08 * volume-mean radius
  const reUm = reM * 1e6;
  const tau = (3 * lwp) / (2 * rhoW * reM);
  const albedo = tau / (tau + 7.7); // Twomey two-stream marine stratus approximation
  const reflectedWm2 = 340 * albedo; // global-mean top-of-atmosphere solar ~340 W/m^2
  return { reUm, tau, albedo, reflectedWm2 };
}
