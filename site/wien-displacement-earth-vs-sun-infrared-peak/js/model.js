export function compute({ tempK = 288 } = {}) {
  const T = Math.max(2, Number.isFinite(Number(tempK)) ? Number(tempK) : 288);
  const b = 2897.771955; // um * K
  const lambdaUm = b / T;
  const lambdaNm = lambdaUm * 1000;
  const freqThz = 299.792458 / lambdaUm;
  const logLambdaUm = Math.log10(lambdaUm);
  return { lambdaUm, lambdaNm, freqThz, logLambdaUm };
}
