export function firePremium(d, probPct, { rebuild = d.rebuild_aud, load = d.expense_load } = {}) {
  const expectedLoss = (probPct / 100) * rebuild;
  const totalPrem = d.base_nonfire_aud + expectedLoss * load;
  const incomePct = (totalPrem / d.income_aud) * 100;
  return { probPct, expectedLoss, totalPrem, incomePct, unaffordable: incomePct >= 5.0 };
}
