export function lclMeters(tempC, dewpointC) {
  return 125 * Math.max(0, tempC - dewpointC);
}
export function lclFeet(tempC, dewpointC) {
  return lclMeters(tempC, dewpointC) * 3.28084;
}
export function tempAtHeight(tempC, heightM) {
  // Dry adiabatic lapse rate ~9.8 C / km
  return tempC - 0.0098 * Math.max(0, heightM);
}
