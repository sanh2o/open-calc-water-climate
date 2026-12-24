export function quakeLogJ(m) { return 4.8 + 1.5 * m; }
export function quakeRatio(m2, m1) { return Math.pow(10, 1.5 * (m2 - m1)); }
export function quakeTntMt(m) { return Math.pow(10, quakeLogJ(m)) / 4.184e15; }
