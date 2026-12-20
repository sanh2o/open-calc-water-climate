export function requiredPairs(effectFrac, cv = 0.90, { zSum = 2.80 } = {}) {
  // Two-arm randomized cloud-seeding trial (seeded vs control clouds) per arm
  const nPerArm = 2 * Math.pow(zSum * cv / Math.max(0.01, effectFrac), 2);
  return { effectPct: effectFrac * 100, nPerArm: Math.ceil(nPerArm), totalClouds: Math.ceil(nPerArm * 2) };
}
export function summarizeEffects(effects, cv = 0.90) {
  return effects.map((e) => requiredPairs(e, cv));
}
