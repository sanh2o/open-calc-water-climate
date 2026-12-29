export function compute({ volMm3, fallHeightM }) {
  const Vm3 = Math.max(1e3, Number(volMm3) * 1e6); // m^3
  const H = Math.max(50, Number(fallHeightM)); // m vertical drop
  const muDry = 0.62; // dry rock Coulomb friction (~32 deg angle of repose)
  // Scheidegger (1973) / Heim empirical Sturzstrom law above 10^5 m^3
  const muEff = Vm3 <= 1e5 ? muDry : Math.max(0.06, muDry * Math.pow(Vm3 / 1e5, -0.156));
  const runoutKm = (H / muEff) / 1000;
  const dryRunoutKm = (H / muDry) / 1000;
  const excessMult = runoutKm / dryRunoutKm;
  const angleDeg = (Math.atan(muEff) * 180) / Math.PI;
  return { muEff, runoutKm, dryRunoutKm, excessMult, angleDeg };
}
