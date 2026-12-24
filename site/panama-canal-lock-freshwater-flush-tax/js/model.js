export function canalFlushGL(transitsDay, perShipML = 197, recycleFrac = 0) {
  return (Math.max(0, transitsDay) * perShipML * (1 - Math.max(0, Math.min(0.8, recycleFrac)))) / 1000;
}
export function equivPeopleM(transitsDay, perCapL = 150, recycleFrac = 0) {
  return (canalFlushGL(transitsDay, 197, recycleFrac) * 1e9) / Math.max(50, perCapL) / 1e6;
}
