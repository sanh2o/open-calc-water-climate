export function sandBalance(cities, { sandRatio = 2.1, mSandShare = 0.0 } = {}) {
  return cities.map((c) => {
    const grossSandMt = c.cement_mt_yr * sandRatio;
    const riverDemandMt = grossSandMt * (1 - mSandShare);
    const overshootMult = riverDemandMt / Math.max(0.1, c.river_replenish_mt_yr);
    return { ...c, grossSandMt, riverDemandMt, overshootMult, deficitMt: Math.max(0, riverDemandMt - c.river_replenish_mt_yr) };
  });
}
