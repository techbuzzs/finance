import { bermudan } from "./lattice";
import type { ExerciseNode } from "./lattice";
import { crr, discountCurve, maturities, normalCdf, normalPdf, option, swap, swaption, terminalModel, xccy } from "./models";
import type { Deal, Desk } from "./deskConfig";
import { fxPairs } from "./deskConfig";

export type Point = [number, number];
export type Series = { label: string; points: Point[]; style?: "area" | "bar" | "dash" | "dot" | "band"; lower?: Point[] };
export type ChartData = { title: string; xUnit: string; yUnit: string; series: Series[]; strike?: number; curve?: { points: Point[]; key: "curve" | "foreignCurve" }; inset?: ChartData; lattice?: { time: number; nodes: { j: number; rate: number; targets: number[] }[] }[] };
export type Metric = { label: string; value: string };
export type DeskData = { charts: [ChartData, ChartData]; metrics: Metric[]; summary: number | null; summaryLabel: string; schedule?: { headings: string[]; rows: string[][] }; nodes?: ExerciseNode[]; caveat?: string };

const n = (value: number, precision = 2) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: precision }).format(value);
const money = (value: number, currency: string) => {
  const magnitude = Math.abs(value);
  const maximumFractionDigits = magnitude !== 0 && magnitude < 100 ? 4 : magnitude < 10000 ? 2 : 0;
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits, minimumFractionDigits: maximumFractionDigits > 2 ? 2 : 0 }).format(value);
};
const sample = (low: number, high: number, f: (x: number) => number, count = 62): Point[] =>
  Array.from({ length: count + 1 }, (_, i) => {
    const x = low + (high - low) * i / count;
    return [x, f(x)];
  });
const series = (label: string, points: Point[], style?: Series["style"]): Series => ({ label, points, style });
const asPercent = (value: number) => n(value * 100, 3) + "%";
const pct = (value: number) => value / 100;

export function analyze(desk: Desk, d: Deal): DeskData {
  const expiry = d.expiry;
  const vol = pct(d.vol);
  if (desk === "fx") {
    const pair = fxPairs[d.pair];
    const r = pct(d.domestic), q = pct(d.foreign);
    const forward = d.spot * Math.exp((r - q) * expiry);
    const tick = d.pair === "USD/JPY" ? 0.01 : 0.0001;
    const metrics = option(d.spot, d.strike, vol, expiry, r, q, d.side);
    const leftVol = Math.max(0.002, vol + pct(d.bf - d.rr / 2));
    const rightVol = Math.max(0.002, vol + pct(d.bf + d.rr / 2));
    function deltaStrike(wingVol: number, side: number) {
      const target = Math.min(0.99, 0.25 * Math.exp(q * expiry));
      let lo = -6, hi = 6;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (normalCdf(mid) < target) lo = mid;
        else hi = mid;
      }
      return forward * Math.exp((wingVol ** 2 * expiry) / 2 - side * (lo + hi) / 2 * wingVol * Math.sqrt(expiry));
    }
    const points: Point[] = [[deltaStrike(leftVol, -1), leftVol * 100], [forward, d.vol], [deltaStrike(rightVol, 1), rightVol * 100]];
    points.sort((a, b) => a[0] - b[0]);
    const smile: Point[] = points.slice(0, -1).flatMap(([x, y], i) => sample(x, points[i + 1][0], (s) => {
      const t = (s - x) / (points[i + 1][0] - x);
      return y + (points[i + 1][1] - y) * t * t * (3 - 2 * t);
    }, 16));
    return {
      summary: metrics.pv, summaryLabel: pair.quote + " option premium",
      metrics: [{ label: "Forward outright", value: n(forward, 4) }, { label: "Forward points", value: n((forward - d.spot) / tick, 1) + " pips" },
      { label: "Spot delta", value: n(metrics.delta, 4) }, { label: "Vega / vol point", value: money(metrics.vega, pair.quote) }],
      charts: [
        { title: "Forward curve", xUnit: "Years", yUnit: d.pair, strike: expiry,
          series: [series("Forward outright", sample(0, Math.max(2, expiry * 1.3), (t) => d.spot * Math.exp((r - q) * t)), "area")] },
        { title: "25Δ risk reversal & butterfly", xUnit: "Strike", yUnit: "Implied vol %", strike: forward,
          series: [series("Indicative smile", smile), series("Put wing / ATM / call wing", points, "dot")] },
      ],
      caveat: "The smile interpolates three unadjusted spot-delta quotes. Pricing uses the ATM vol input. Inconsistent wing inputs may produce an indicative smile that does not support arbitrage-free pricing.",
    };
  }

  if (desk === "equity") {
    const r = pct(d.domestic), q = pct(d.foreign);
    const american = d.exercise === "american";
    const plain = option(d.spot, d.strike, vol, expiry, r, q, d.side);
    const tree = crr(d.spot, d.strike, vol, expiry, r, q, d.side, american);
    const euroTree = american ? crr(d.spot, d.strike, vol, expiry, r, q, d.side, false).pv : tree.pv;
    const model = terminalModel(d.spot, vol, r, q);
    const low = Math.max(0.01, Math.min(d.strike * 0.9, model.quantile(expiry, -3.1)));
    const high = Math.max(d.strike * 1.1, model.quantile(expiry, 3.1));
    const intrinsic = (x: number) => Math.max(0, d.side * (x - d.strike));
    const payoff = sample(low, high, intrinsic);
    const present = sample(low, high, (x) => american
      ? crr(x, d.strike, vol, expiry, r, q, d.side, true).pv
      : option(x, d.strike, vol, expiry, r, q, d.side).pv, 45);
    const distribution = sample(low, high, (x) => model.density(x, expiry));
    const band = (z: number): Series => ({ label: "±" + z + "σ", points: sample(0, expiry, (t) => model.quantile(t, z), 32),
      lower: sample(0, expiry, (t) => model.quantile(t, -z), 32), style: "band" });
    const metrics = [{ label: "BSM European", value: money(plain.pv, d.currency) }, { label: "CRR " + d.exercise.charAt(0).toUpperCase() + d.exercise.slice(1), value: money(tree.pv, d.currency) },
      { label: "Delta · BSM", value: n(plain.delta, 4) }, { label: "Vega / point · BSM", value: money(plain.vega, d.currency) },
      { label: "Gamma · BSM", value: n(plain.gamma, 6) }, { label: "Theta / day · BSM", value: money(plain.theta, d.currency) }];
    if (american) metrics.push({ label: "Early exercise · CRR", value: money(tree.pv - euroTree, d.currency) });
    return { summary: american ? tree.pv : plain.pv, summaryLabel: d.currency + " option premium", metrics,
      charts: [
        { title: "Terminal distribution & volatility cone", xUnit: "Terminal price", yUnit: "Density", strike: d.strike,
          series: [series("Lognormal density", distribution, "area"), series("ITM region", sample(d.side === 1 ? d.strike : low, d.side === 1 ? high : d.strike, (x) => model.density(x, expiry)), "area")],
          inset: { title: "Volatility cone", xUnit: "Years", yUnit: "Price", series: [band(2), band(1)] } },
        { title: "Premium vs. exercise payoff", xUnit: "Hypothetical spot", yUnit: d.currency, strike: d.strike, series: [
          { label: "Time value", points: present, lower: present.map(([x]) => [x, intrinsic(x)]), style: "band" },
          series("Total premium", present), series("Intrinsic payoff", payoff, "dash")],
          inset: american ? { title: "Optimal exercise boundary", xUnit: "Years", yUnit: "Spot", series: [series("Boundary", tree.boundary, "dot")] } : undefined },
      ],
      caveat: "The European premium minus spot intrinsic can be negative with carry. The probability cone displays pointwise lognormal quantiles.",
    };
  }

  const curve = discountCurve(d.curve, d.curveMode);
  const zero = (t: number) => t === 0 ? d.curve[0] : -Math.log(curve(t)) / t * 100;
  const curveChart: ChartData = { title: "Editable zero curve", xUnit: "Years", yUnit: "Zero rate %", series: [
    series("Interpolated zero rate", sample(0.25, 30, zero)), series("Input nodes", maturities.map((t, i) => [t, d.curve[i]]), "dot")],
    curve: { key: "curve", points: maturities.map((t, i) => [t, d.curve[i]]) } };

  if (desk === "irs") {
    const result = swap(curve, 0, d.tenor, pct(d.fixed), d.notional);
    const direction = d.side;
    const dv01 = (shifts: number[]) => direction * (swap(discountCurve(shifts, d.curveMode), 0, d.tenor, pct(d.fixed), d.notional).pv - result.pv);
    const keys: Point[] = maturities.map((_, i) => [i + 1, dv01(d.curve.map((v, j) => v + (i === j ? 0.01 : 0)))]);
    const precision = money(direction * result.pv, d.currency);
    return { summary: direction * result.pv, summaryLabel: d.currency + " net MTM", metrics: [
      { label: "Par fixed rate", value: asPercent(result.par) }, { label: "Net MTM", value: precision },
      { label: "Parallel DV01", value: money(dv01(d.curve.map((v) => v + 0.01)), d.currency) + "/bp" },
      { label: "Annuity PVBP", value: money(d.notional * result.annuity / 10000, d.currency) }],
      charts: [curveChart, { title: "Fixed and floating cashflow legs", xUnit: "Payment year", yUnit: d.currency,
        series: [series("Floating leg", result.flows.map((row) => [row.t, direction * row.float]), "bar"),
          series("Fixed leg", result.flows.map((row) => [row.t, -direction * row.fixed]), "bar")],
        inset: { title: "Key-rate DV01", xUnit: "Nodes · 3M to 30Y", yUnit: d.currency + "/bp", series: [series("Signed PV change", keys, "bar")] } }],
      schedule: { headings: ["Year", "Fixed", "Floating", "Net PV"], rows: result.flows.map((row) => [n(row.t), money(-direction * row.fixed, d.currency), money(direction * row.float, d.currency), money(direction * (row.float - row.fixed) * row.df, d.currency)]) },
    };
  }

  if (desk === "xccy") {
    const foreign = discountCurve(d.foreignCurve, d.curveMode);
    const value = (spot: number, basis = d.basis) => xccy(curve, foreign, 1 / spot, 1 / d.initialFx, d.notional, d.tenor, basis / 10000);
    const result = value(d.spot);
    const unit = d.foreignCurrency + " per USD";
    const foreignRates = sample(0.25, 30, (t) => -Math.log(foreign(t)) / t * 100);
    return { summary: result.pv, summaryLabel: "USD net MTM", metrics: [
      { label: "USD net MTM", value: money(result.pv, "USD") },
      { label: "Basis PV01", value: money(value(d.spot, d.basis + 1).pv - result.pv, "USD") + "/bp" },
      { label: "FX down 15%", value: money(value(d.spot * 0.85).pv - result.pv, "USD") },
      { label: "FX up 15%", value: money(value(d.spot * 1.15).pv - result.pv, "USD") }],
      charts: [{ ...curveChart, title: "USD SOFR and foreign zero curves", series: [
        series("USD SOFR", curveChart.series[0].points), series(d.foreignCurrency === "INR" ? "INR MIBOR / OIS" : "EUR €STR", foreignRates, "dash"),
        series("USD nodes", curveChart.curve!.points, "dot")],
        inset: { title: "Foreign curve nodes", xUnit: "Years", yUnit: "Zero rate %", series: [series("Foreign", foreignRates)],
          curve: { key: "foreignCurve", points: maturities.map((t, i) => [t, d.foreignCurve[i]]) } } },
        { title: "Net MTM under FX spot shocks", xUnit: unit, yUnit: "USD", strike: d.spot,
          series: [series("Net present value", sample(d.spot * 0.85, d.spot * 1.15, (s) => value(s).pv), "area")] }],
      schedule: { headings: ["Year", "Pay USD", "Receive " + d.foreignCurrency, "Net PV in USD"], rows: result.flows.map((row) => [n(row.t), money(row.domestic, "USD"), money(row.foreign, d.foreignCurrency), money(row.pv, "USD")]) },
      caveat: "USD is the reporting currency. FX is foreign units per USD. Both principal exchanges are included and the initial exchange is treated as occurring today.",
    };
  }

  if (desk === "swaption") {
    const underlying = swap(curve, expiry, expiry + d.tenor, pct(d.fixed), d.notional);
    const forward = underlying.par;
    const strike = pct(d.fixed);
    const annuity = underlying.annuity * d.notional;
    const sigma = d.model === "black" ? vol : d.normalVol / 10000;
    const price = swaption(forward, strike, sigma, expiry, annuity, d.side, d.model);
    const validBlack = forward > 0 && strike > 0;
    const width = d.model === "normal" ? sigma * Math.sqrt(expiry) * 3.5 : Math.abs(forward) * vol * Math.sqrt(expiry) * 3.5 + .001;
    const low = d.model === "black" ? Math.max(0.000001, Math.min(forward - width, strike * 0.95)) : Math.min(forward - width, strike - 0.001);
    const high = Math.max(low + 0.002, forward + width, strike + 0.001);
    const density = (x: number) => d.model === "normal"
      ? normalPdf((x - forward) / (sigma * Math.sqrt(expiry))) / (sigma * Math.sqrt(expiry))
      : forward > 0 ? terminalModel(forward, sigma, 0, 0).density(x, expiry) : 0;
    return { summary: price?.pv ?? null, summaryLabel: d.currency + " swaption premium",
      metrics: [{ label: "Forward par rate", value: asPercent(forward) }, { label: "Annuity PVBP", value: money(annuity / 10000, d.currency) },
        { label: "Vega / " + (d.model === "black" ? "vol point" : "normal vol bp"), value: price ? money(price.vega / (d.model === "black" ? 100 : 10000), d.currency) : "Unavailable" },
        { label: "PV per 1% PVBP increase", value: price ? money(price.pv / 100, d.currency) : "Unavailable" }],
      charts: [
        { title: "Forward swap rate distribution", xUnit: "Forward rate %", yUnit: "Density", strike: d.fixed,
          series: [series(d.model === "black" ? "Lognormal" : "Normal", sample(low, high, density).map(([x, y]) => [x * 100, y]), "area")] },
        { title: "Premium by annuity PVBP", xUnit: d.currency + " PVBP", yUnit: d.currency, strike: annuity / 10000, series: [
          series("Model premium", price ? sample(annuity * 0.6 / 10000, annuity * 1.4 / 10000, (a) => price.unit * a * 10000) : [], "area")] },
      ], caveat: d.model === "black" && !validBlack ? "Black-76 requires a positive forward and strike. Choose Bachelier for this scenario." : undefined,
    };
  }

  const start = Math.round(d.expiry * 4) / 4;
  const end = Math.max(start + 0.25, Math.round(d.tenor * 4) / 4);
  const result = bermudan(curve, start, end, pct(d.fixed), d.notional, d.side, d.meanReversion, pct(d.hwVol));
  const european = Math.max(...result.european.map((item) => item.pv));
  const boundary: Point[] = result.european.flatMap(({ time }) => {
    const exercise = result.nodes.filter((node) => node.time === time && node.take).map((node) => node.rate * 100);
    return exercise.length ? [[time, d.side === 1 ? Math.min(...exercise) : Math.max(...exercise)]] : [];
  });
  const plotted = result.tree.filter(({ time }) => time <= result.european.at(-1)!.time);
  const average = (row: { time: number; pv: number }) => [row.time, row.pv] as Point;
  return { summary: result.pv, summaryLabel: d.currency + " Bermudan premium", metrics: [
    { label: "Bermudan PV", value: money(result.pv, d.currency) }, { label: "Best co-terminal European", value: money(european, d.currency) },
    { label: "Exercise switch premium", value: money(Math.max(0, result.pv - european), d.currency) },
    { label: "Eligible exercise dates", value: result.european.map((row) => n(row.time) + "Y").join(" · ") }],
    charts: [{ title: "Hull–White exercise lattice", xUnit: "Years", yUnit: "Short rate %", lattice: plotted, series: [
      series("Exercise boundary", boundary, "dash"),
      series("Continuation nodes", result.nodes.filter((node) => !node.take).map((node) => [node.time, node.rate * 100]), "dot"),
      series("Exercise nodes", result.nodes.filter((node) => node.take).map((node) => [node.time, node.rate * 100]), "dot")] },
      { title: "Value of an early-exercise choice", xUnit: "Single exercise date", yUnit: d.currency, series: [
        series("Co-terminal Europeans", result.european.map(average), "bar"),
        series("Bermudan PV", [[result.european[0].time, result.pv], [result.european.at(-1)!.time, result.pv]], "dash")] }],
    schedule: { headings: ["Exercise year", "Single-exercise PV"], rows: result.european.map(({ time, pv }) => [n(time), money(pv, d.currency)]) },
    nodes: result.nodes,
    caveat: "Rates fit the input discount factors at quarterly steps. Exercise dates share the same model and final swap maturity." + (start !== d.expiry || end !== d.tenor ? " Actual lattice dates are " + n(start) + "Y first exercise and " + n(end) + "Y final maturity." : ""),
  };
}

export { n, money };
