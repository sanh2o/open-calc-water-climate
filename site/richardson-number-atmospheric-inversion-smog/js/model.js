export function compute({ mixHeightM, windMs, emitIndex }) {
  const H = Math.max(80, Number(mixHeightM));
  const u = Math.max(0.5, Number(windMs));
  const E = Math.max(10, Number(emitIndex)); // scaled urban emission flux -> ug/m3 at 1 m/s*m
  const ventIndex = H * u; // m2/s ventilation coefficient
  const pm25 = (E * 1000) / ventIndex; // calibrated so summer 1500*4=6000 => 18 ug/m3
  const ratioVsSummer = pm25 / 18;
  const whoMult = pm25 / 15; // WHO 24h guideline = 15 ug/m3
  return { ventIndex, pm25, ratioVsSummer, whoMult };
}
