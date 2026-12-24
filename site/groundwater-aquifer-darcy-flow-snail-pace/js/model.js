export function seepageMDay(kMday, grad = 0.005, porosity = 0.25) {
  return (Math.max(1e-6, kMday) * Math.max(1e-5, grad)) / Math.max(0.05, porosity);
}
export function yearsPerKm(kMday, grad = 0.005, porosity = 0.25) {
  return 1000 / (seepageMDay(kMday, grad, porosity) * 365.25);
}
