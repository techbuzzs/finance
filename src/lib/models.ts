export type Side = 1 | -1;
export type CurveMode = "log-linear" | "nelson-siegel";
export type Discount = (time: number) => number;
export const maturities = [0.25, 1, 2, 5, 10, 30] as const;
export const maturityLabels = ["3M", "1Y", "2Y", "5Y", "10Y", "30Y"];
export const normalPdf = (z: number) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);

export function normalCdf(z: number) {
  const x = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = normalPdf(z) * x * (0.31938153 + x * (-0.356563782 + x * (1.781477937 + x * (-1.821255978 + x * 1.330274429))));
  return z < 0 ? tail : 1 - tail;
}

export function option(spot: number, strike: number, vol: number, t: number, r: number, q: number, side: Side) {
  const spread = vol * Math.sqrt(t);
  const carry = Math.exp(-q * t);
  const discount = Math.exp(-r * t);
  const d1 = (Math.log(spot / strike) + (r - q + vol * vol / 2) * t) / spread;
  const d2 = d1 - spread;
  return {
    pv: Math.max(0, side * (spot * carry * normalCdf(side * d1) - strike * discount * normalCdf(side * d2))),
    delta: side * carry * normalCdf(side * d1),
    gamma: carry * normalPdf(d1) / (spot * spread),
    vega: spot * carry * normalPdf(d1) * Math.sqrt(t) / 100,
    theta: (-spot * carry * normalPdf(d1) * vol / (2 * Math.sqrt(t)) + side *
      (q * spot * carry * normalCdf(side * d1) - r * strike * discount * normalCdf(side * d2))) / 365,
    itm: normalCdf(side * d2),
  };
}

export function crr(spot: number, strike: number, vol: number, t: number, r: number, q: number, side: Side, american: boolean) {
  const steps = Math.min(192, Math.max(96, Math.ceil(t * ((r - q) / vol) ** 2) + 1));
  const dt = t / steps;
  const jump = vol * Math.sqrt(dt);
  const growth = Math.exp((r - q) * dt);
  const up = Math.exp(jump);
  const down = 1 / up;
  const admissible = growth >= down && growth <= up;
  // Recenter extreme carry scenarios so the lattice still has positive martingale weights.
  const center = admissible ? 0 : (r - q) * dt - Math.log(Math.cosh(jump));
  const p = admissible ? (growth - down) / (up - down) : 0.5;
  const discount = Math.exp(-r * dt);
  const node = (i: number, j: number) => spot * Math.exp(i * center + (2 * j - i) * jump);
  const payoff = (s: number) => Math.max(side * (s - strike), 0);
  const values = Array.from({ length: steps + 1 }, (_, j) => payoff(node(steps, j)));
  const boundary: [number, number][] = [[t, strike]];
  for (let i = steps - 1; i >= 0; i--) {
    let threshold = side === 1 ? Infinity : -Infinity;
    for (let j = 0; j <= i; j++) {
      const hold = discount * ((1 - p) * values[j] + p * values[j + 1]);
      const s = node(i, j);
      const exercise = payoff(s);
      values[j] = american ? Math.max(hold, exercise) : hold;
      if (american && exercise > hold + 1e-8 && exercise > 0) {
        threshold = side === 1 ? Math.min(threshold, s) : Math.max(threshold, s);
      }
    }
    if (Number.isFinite(threshold)) boundary.push([i * dt, threshold]);
  }
  return { pv: values[0], boundary: boundary.reverse() };
}

export function terminalModel(spot: number, vol: number, r: number, q: number) {
  const quantile = (time: number, z: number) => spot * Math.exp((r - q - vol * vol / 2) * time + z * vol * Math.sqrt(time));
  function density(s: number, t: number) {
    if (s <= 0) return 0;
    const spread = vol * Math.sqrt(t);
    return normalPdf(Math.log(s / quantile(t, 0)) / spread) / (s * spread);
  }
  return { quantile, density };
}

function solve3(matrix: number[][]) {
  const a = matrix.map((row) => row.slice());
  for (let col = 0; col < 3; col++) {
    let pivot = col;
    for (let row = col + 1; row < 3; row++) if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
    [a[col], a[pivot]] = [a[pivot], a[col]];
    const divisor = a[col][col];
    for (let j = col; j <= 3; j++) a[col][j] /= divisor;
    for (let row = 0; row < 3; row++) {
      if (row === col) continue;
      const scale = a[row][col];
      for (let j = col; j <= 3; j++) a[row][j] -= scale * a[col][j];
    }
  }
  return a.map((row) => row[3]);
}

const basis = (time: number, tau: number) => {
  const x = time / tau;
  const level = x === 0 ? 1 : -Math.expm1(-x) / x;
  return [1, level, level - Math.exp(-x)];
};

export function discountCurve(zeroRates: readonly number[], mode: CurveMode): Discount {
  const rates = zeroRates.map((rate) => rate / 100);
  if (mode === "nelson-siegel") {
    const fits = [0.45, 0.75, 1.1, 1.6, 2.4, 3.5, 5, 8].map((tau) => {
      const samples = maturities.map((time) => basis(time, tau));
      const fit = solve3([0, 1, 2].map((i) => [
        ...[0, 1, 2].map((j) => samples.reduce((sum, sample) => sum + sample[i] * sample[j], 0)),
        samples.reduce((sum, sample, j) => sum + sample[i] * rates[j], 0),
      ]));
      const zero = (time: number) => basis(time, tau).reduce((sum, value, i) => sum + value * fit[i], 0);
      const residual = maturities.reduce((sum, time, i) => sum + (zero(time) - rates[i]) ** 2, 0);
      return { zero, residual };
    }).sort((a, b) => a.residual - b.residual);
    return (time) => Math.exp(-fits[0].zero(time) * time);
  }
  const logDiscounts = maturities.map((time, i) => -time * rates[i]);
  return (time) => {
    if (time <= maturities[0]) return Math.exp(-rates[0] * time);
    const upper = maturities.findIndex((term) => term >= time);
    const right = upper < 0 ? maturities.length - 1 : upper;
    const left = right - 1;
    const fraction = (time - maturities[left]) / (maturities[right] - maturities[left]);
    return Math.exp(logDiscounts[left] + fraction * (logDiscounts[right] - logDiscounts[left]));
  };
}

export function couponDates(start: number, end: number) {
  const dates = [];
  for (let from = start; from < end - 1e-9;) {
    const to = Math.min(end, from + 0.5);
    dates.push({ from, to, accrual: to - from });
    from = to;
  }
  return dates;
}

export function swap(discount: Discount, start: number, end: number, fixed: number, notional: number) {
  const flows = couponDates(start, end).map(({ from, to, accrual }) => ({
    t: to, fixed: notional * fixed * accrual, float: notional * (discount(from) / discount(to) - 1),
    df: discount(to), accrual,
  }));
  const annuity = flows.reduce((sum, row) => sum + row.df * row.accrual, 0);
  const par = (discount(start) - discount(end)) / annuity;
  return { flows, annuity, par, pv: notional * annuity * (par - fixed) };
}

export function xccy(domestic: Discount, foreign: Discount, fx: number, initialFx: number, amount: number, tenor: number, basisRate: number) {
  const foreignAmount = amount / initialFx;
  const flows = [{ t: 0, domestic: amount, foreign: -foreignAmount, pv: amount - fx * foreignAmount }];
  for (const { from, to, accrual } of couponDates(0, tenor)) {
    const principal = to === tenor ? 1 : 0;
    const domesticFlow = -amount * (domestic(from) / domestic(to) - 1 + principal);
    const foreignFlow = foreignAmount * (foreign(from) / foreign(to) - 1 + basisRate * accrual + principal);
    flows.push({ t: to, domestic: domesticFlow, foreign: foreignFlow, pv: domesticFlow * domestic(to) + foreignFlow * fx * foreign(to) });
  }
  return { flows, pv: flows.reduce((sum, row) => sum + row.pv, 0) };
}

export function swaption(forward: number, strike: number, vol: number, expiry: number, annuity: number, side: Side, model: "black" | "normal") {
  const spread = vol * Math.sqrt(expiry);
  if (model === "black") {
    if (strike <= 0 || forward <= 0) return null;
    const d1 = Math.log(forward / strike) / spread + spread / 2;
    const d2 = d1 - spread;
    return { unit: side * (forward * normalCdf(side * d1) - strike * normalCdf(side * d2)), pv: annuity * side * (forward * normalCdf(side * d1) - strike * normalCdf(side * d2)), vega: annuity * forward * normalPdf(d1) * Math.sqrt(expiry) };
  }
  const d = (forward - strike) / spread;
  const unit = side * (forward - strike) * normalCdf(side * d) + spread * normalPdf(d);
  return { unit, pv: annuity * unit, vega: annuity * normalPdf(d) * Math.sqrt(expiry) };
}
