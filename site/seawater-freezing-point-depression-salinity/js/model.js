export function compute({ salPsu, depthM }) {
  const S = Math.max(0, Math.min(45, Number(salPsu)));
  const z = Math.max(0, Number(depthM));
  // Millero (1978) / UNESCO EOS-80 freezing point of seawater (C)
  const tFreezeC = -0.0575 * S + 1.710523e-3 * Math.pow(S, 1.5) - 2.154996e-4 * S * S - 7.53e-4 * z;
  // Temperature of maximum density T_md(S) ~ 3.98 - 0.216 * S
  const tMaxDensC = 3.98 - 0.216 * S;
  const gapC = tMaxDensC - tFreezeC; // negative => sinks all the way to freezing (open ocean regime)
  const sinksToFreeze = gapC <= 0 ? 1 : 0;
  return { tFreezeC, tMaxDensC, gapC, sinksToFreeze };
}
