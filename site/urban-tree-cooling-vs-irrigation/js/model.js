export function treeBalance(c, { waterKwhM3 = null } = {}) {
  const wk = waterKwhM3 !== null ? waterKwhM3 : c.water_kwh_m3;
  const irrKwh = c.irr_m3 * wk;
  const netKwh = c.ac_saved_kwh - irrKwh;
  const ratio = c.ac_saved_kwh / Math.max(0.01, irrKwh);
  return { ...c, irrKwh, netKwh, ratio };
}
