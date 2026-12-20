export function siltNutrients(d, { siltMt = d.silt_mt_yr, nPriceUsdT = d.n_usd_t } = {}) {
  const nKt = siltMt * 1e3 * d.n_frac;
  const pKt = siltMt * 1e3 * d.p_frac;
  const kKt = siltMt * 1e3 * d.k_frac;
  const totalKt = nKt + pKt + kKt;
  const nEnergyPj = (nKt * 1e3 * d.n_energy_gj_t) / 1e6;
  const nCostUsdM = (nKt * 1e3 * nPriceUsdT) / 1e6;
  const nKgPerHa = (nKt * 1e6) / (d.delta_crop_m_ha * 1e6);
  return { siltMt, nKt, pKt, kKt, totalKt, nEnergyPj, nCostUsdM, nKgPerHa };
}
