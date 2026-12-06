import type { CurveMode, Side } from "./models";

export const deskNames = {
  fx: "FX & forwards", equity: "Equity options", irs: "Interest rate swaps",
  xccy: "Cross-currency", swaption: "European swaptions", bermudan: "Bermudan swaptions",
} as const;
export type Desk = keyof typeof deskNames;
export const desks = Object.keys(deskNames) as Desk[];
export const fxPairs = {
  "USD/INR": { spot: 84.5, domestic: 6.5, foreign: 4.4, quote: "INR" },
  "EUR/USD": { spot: 1.08, domestic: 4.4, foreign: 2.3, quote: "USD" },
  "USD/JPY": { spot: 151, domestic: 0.65, foreign: 4.4, quote: "JPY" },
  "GBP/USD": { spot: 1.27, domestic: 4.4, foreign: 4.25, quote: "USD" },
} as const;
export type Pair = keyof typeof fxPairs;
export const numberFields = {
  spot: [0.2, 60000], strike: [0.2, 60000], vol: [2, 90], expiry: [0.25, 8],
  domestic: [-3, 18], foreign: [-3, 18], rr: [-12, 12], bf: [-4, 10],
  tenor: [1, 15], fixed: [-3, 18], notional: [1000, 100000000], basis: [-200, 200],
  normalVol: [5, 300], meanReversion: [0.005, 0.8], hwVol: [0.05, 5], initialFx: [0.2, 300],
} as const;
export type NumberField = keyof typeof numberFields;

export type Deal = Record<NumberField, number> & {
  side: Side; pair: Pair; model: "black" | "normal"; exercise: "european" | "american";
  curveMode: CurveMode; curve: number[]; foreignCurve: number[]; currency: "USD" | "INR" | "EUR"; foreignCurrency: "INR" | "EUR";
};
const base: Deal = {
  spot: 84.5, strike: 85, vol: 12, expiry: 1, domestic: 6.5, foreign: 4.4, rr: 2, bf: 0.6,
  tenor: 5, fixed: 4.0, notional: 1000000, basis: -20,
  normalVol: 80, meanReversion: 0.08, hwVol: 1, initialFx: 84.5,
  side: 1, pair: "USD/INR", model: "black", exercise: "european", curveMode: "log-linear",
  curve: [4.25, 4.1, 3.95, 4.05, 4.3, 4.55], foreignCurve: [6.45, 6.5, 6.55, 6.6, 6.77, 6.94], currency: "USD", foreignCurrency: "INR",
};
export const presets: Record<Desk, Deal> = {
  fx: base,
  equity: { ...base, spot: 24000, strike: 24200, vol: 19, expiry: 0.5, domestic: 6.5, foreign: 1.1, currency: "INR" },
  irs: { ...base },
  xccy: { ...base, spot: 84.5, initialFx: 84.5, basis: -27 },
  swaption: { ...base, expiry: 2, fixed: 4.25, vol: 22 },
  bermudan: { ...base, expiry: 1, tenor: 5, fixed: 4.25 },
};

export const notes: Record<Desk, { heading: string; idea: string; formula: string; risk: string; preset: string }> = {
  fx: { heading: "FX & forward pricing", idea: "A forward offsets the interest you earn in one currency against financing in the other. Options use the same carry in their underlying forward.", formula: "F = S exp[(rᵈ − rᶠ)T]\nC = S exp(−rᶠT) Φ(d₁) − K exp(−rᵈT) Φ(d₂)", risk: "Rate differential and the price of upside versus downside volatility.", preset: "USD/INR 84.50" },
  equity: { heading: "Equity option anatomy", idea: "A premium can exceed the immediate payoff because the holder can benefit from favorable outcomes later. Exercise style determines when they can take the payoff.", formula: "Vᵗʳᵉᵉ = max[intrinsic, exp(−rΔt) E(V′)]\nVᴱ = exp(−rT) E[(ϕ(Sₜ − K))⁺]", risk: "Spot and volatility move the distribution relative to the strike.", preset: "Index call" },
  irs: { heading: "Interest rate swaps", idea: "Drag a zero-rate node to see how projected coupons and discounting change together. The par coupon is the one that gives the swap a zero present value.", formula: "A = Σ αᵢ P(tᵢ)\nKₚₐᵣ = [P(0) − P(T)] / A\nPVₚₐᵧ = N A (Kₚₐᵣ − K)", risk: "Curve slope and where the swap carries its maturity exposure.", preset: "5Y OIS swap" },
  xccy: { heading: "Cross-currency swaps", idea: "Each floating leg is forecast and discounted in its own currency. The locked conversion sets notionals. The current conversion translates the foreign leg into USD.", formula: "PVᴜѕᴅ = Σ CFᴜѕᴅ Pᴜѕᴅ + (Σ CFᶠ Pᶠ) / S\nCFᶠ includes α × basis on the receive leg", risk: "Basis and foreign principal conversion, including the initial exchange.", preset: "USD/INR basis swap" },
  swaption: { heading: "European swaptions", idea: "An option on a swap compares its forward par rate with the strike. The annuity converts the rate payoff into money. A normal rate model supports negative forwards and strikes.", formula: "Black payer = N A [F Φ(d₁) − K Φ(d₂)]\nNormal payer = N A [(F − K) Φ(d) + σₙ√T φ(d)]", risk: "Forward swap volatility and annuity PVBP.", preset: "2Y×5Y payer swaption" },
  bermudan: { heading: "Bermudan exercise", idea: "On each eligible date, compare the value of exercising into the remaining swap with the value of holding. The tree discounts those choices backward to today.", formula: "Vᵢ = max(intrinsicᵢ, Pᵢ E[Vᵢ₊₁]) at exercise\nPremium = Vᴮ − max(Vᴱ₁, …, Vᴱₙ)", risk: "Repeated exercise opportunities and how mean reversion affects the rate path.", preset: "1Y–4Y into 5Y swap" },
};

export function isDeal(value: unknown): value is Deal {
  if (!value || typeof value !== "object") return false;
  const deal = value as Deal;
  const curve = (rates: unknown) => Array.isArray(rates) && rates.length === 6 && rates.every((rate) =>
    typeof rate === "number" && Number.isFinite(rate) && rate >= -3 && rate <= 18);
  return Object.entries(numberFields).every(([key, [min, max]]) => {
    const field = deal[key as NumberField];
    return typeof field === "number" && Number.isFinite(field) && field >= min && field <= max;
  }) && (deal.side === 1 || deal.side === -1) &&
    Object.hasOwn(fxPairs, deal.pair) && ["black", "normal"].includes(deal.model) &&
    ["european", "american"].includes(deal.exercise) && ["log-linear", "nelson-siegel"].includes(deal.curveMode) &&
    ["USD", "INR", "EUR"].includes(deal.currency) && ["INR", "EUR"].includes(deal.foreignCurrency) &&
    curve(deal.curve) && curve(deal.foreignCurve);
}
