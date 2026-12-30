export function compute({ elevKm = 5.0, rhoCrust = 2700, rhoMantle = 3300 } = {}) {
  const h = Math.max(0.1, Number(elevKm) || 5);
  const rc = Math.max(2400, Math.min(3100, Number(rhoCrust) || 2700));
  const rm = Math.max(rc + 100, Number(rhoMantle) || 3300);
  const mult = rc / (rm - rc);
  const rootKm = h * mult;
  const totalMohoKm = 35 + h + rootKm; // 35 km reference sea-level crust
  return { mult, rootKm, totalMohoKm, rootSharePct: (rootKm / (rootKm + h)) * 100 };
}
