/** Monotone bisection: undefined roots are represented by NaN, never a capped answer. */
export function solveMonotone(fn: (x: number) => number, target: number, low: number, high: number): number {
  let a = fn(low) - target;
  const b = fn(high) - target;
  if (!Number.isFinite(a) || !Number.isFinite(b) || a * b > 0) return NaN;
  if (a === 0) return low;
  if (b === 0) return high;
  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const value = fn(mid) - target;
    if (!Number.isFinite(value)) return NaN;
    if (Math.abs(value) < 1e-10) return mid;
    if ((value > 0) === (a > 0)) { low = mid; a = value; } else high = mid;
  }
  return (low + high) / 2;
}

/** Coupon-date settlement, annual coupon rate and nominal annual yield in decimals. */
export function couponPrice(face: number, coupon: number, yieldRate: number, periods: number, frequency: number): number {
  const r = yieldRate / frequency;
  if (r <= -1 || periods < 1 || !Number.isInteger(periods)) return NaN;
  const discount = Math.exp(-periods * Math.log1p(r));
  const annuity = r === 0 ? periods : -Math.expm1(-periods * Math.log1p(r)) / r;
  return face * (coupon / frequency * annuity + discount);
}

export function payment(principal: number, monthlyRate: number, months: number): number {
  return monthlyRate === 0 ? principal / months : principal * monthlyRate / -Math.expm1(-months * Math.log1p(monthlyRate));
}

export function loanBalance(principal: number, monthlyRate: number, months: number, paid: number): number {
  if (paid > months) return NaN;
  const remaining = months - paid;
  return monthlyRate === 0 ? principal * remaining / months : payment(principal, monthlyRate, months) * -Math.expm1(-remaining * Math.log1p(monthlyRate)) / monthlyRate;
}

export const callPayoff = (spot: number, strike: number) => Math.max(spot - strike, 0);
export const putPayoff = (spot: number, strike: number) => Math.max(strike - spot, 0);
export function ordered(values: number[]): boolean { return values.every((v, i) => i === 0 || v > values[i - 1]); }

export function poolOutput(inputReserve: number, outputReserve: number, input: number, fee: number): number {
  const net = input * (1 - fee);
  return outputReserve * net / (inputReserve + net);
}
