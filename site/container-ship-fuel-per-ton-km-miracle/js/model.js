export function freightMJ(tonnes, distKm, mjPerTkm) {
  return Math.max(0, tonnes) * Math.max(0, distKm) * Math.max(0, mjPerTkm);
}
export function equivTruckKm(shipDistKm, shipMj = 0.15, truckMj = 2.2) {
  return Math.max(0, shipDistKm) * (shipMj / Math.max(0.01, truckMj));
}
