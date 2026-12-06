import { countTools } from "./catalogCountModels";
import { scheduledBondTools } from "./catalogScheduledBonds";
import { attributionTools } from "./catalogAttribution";
import { insuranceTools } from "./catalogInsurance";
import { operatingBudgetTools } from "./catalogOperatingBudget";
import { severityTools } from "./catalogSeverity";
import { regressionTools } from "./catalogRegression";
import { assetFinanceTools } from "./catalogAssetFinance";
import { executionTools } from "./catalogExecution";
import { expansion } from "./catalogExpansion";
import { batchTwo } from "./catalogBatchTwo";
import { batchThree } from "./catalogBatchThree";
import { batchFour } from "./catalogBatchFour";
import { strategyModels } from "./catalogStrategyModels";
import { seriesTools } from "./catalogSeries";
import { batchFive } from "./catalogBatchFive";
import { forwardModels } from "./catalogForwardModels";
import { curveTools } from "./catalogCurveModels";
import { portfolioTools } from "./catalogPortfolioThree";
import { batchSix } from "./catalogBatchSix";
import { terminalTools } from "./catalogTerminalModels";
import { crr, normalCdf, option, swaption } from "./models";

export type Field = { name: string; initial: number; min: number; max: number; step: number };
export type Tool = {
  slug: string; name: string; group: string; formula: string; description: string; fields: Field[];
  calculate: (v: number[]) => number; unit: string; heavy?: boolean;
  pasteGroups?: {label:string;start:number;count:number}[];
};
const f = (name: string, initial: number, min: number, max: number, step: number): Field => ({ name, initial, min, max, step });
const positive = (name: string, initial: number) => f(name, initial, 0.01, 1_000_000_000, 0.01);
const rate = (name: string, initial: number) => f(name + " (%)", initial, -30, 100, 0.01);
const years = (initial = 1) => f("Years", initial, 0.01, 50, 0.01);
const count = (name: string, initial: number, max = 600) => f(name, initial, 1, max, 1);
const cash = positive;
const pct = (n: number) => n / 100;
const callInputs = [positive("Spot", 100), positive("Strike", 105), f("Volatility (%)", 20, 0.2, 150, 0.1), years(), rate("Risk-free rate", 4), rate("Dividend yield", 1)];
const c = (v: number[], side: 1 | -1) => option(v[0], v[1], pct(v[2]), v[3], pct(v[4]), pct(v[5]), side);
const sum = (a: number[]) => a.reduce((acc, value) => acc + value, 0);
const payment = (principal: number, r: number, months: number) => r === 0 ? principal / months : principal * r / -Math.expm1(-months * Math.log1p(r));
const annuityFV = (flow: number, r: number, terms: number) => r === 0 ? flow * terms : flow * Math.expm1(terms * Math.log1p(r)) / r;
const digital = ([s, k, vol, t, r, q]: number[]) => {
  const above = c([s, k, vol, t, r, q], 1).itm;
  return Math.exp(-pct(r) * t) * above;
};

export function arithmeticAsian([s,k,vol,t,r,q]: number[]) {
  const steps = 24, paths = 10000, dt = t / steps;
  const sigma = pct(vol);
  const drift = (pct(r - q) - sigma * sigma / 2) * dt;
  const diffusion = sigma * Math.sqrt(dt);
  const buffer = new Float64Array(steps);
  let state = 37539, payoffs = 0;
  function random() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return (state + 1) / 4294967297;
  }
  for (let path = 0; path < paths; path += 2) {
    for (let i = 0; i < steps; i += 2) {
      const magnitude = Math.sqrt(-2 * Math.log(random()));
      const phase = 2 * Math.PI * random();
      buffer[i] = magnitude * Math.cos(phase);
      buffer[i + 1] = magnitude * Math.sin(phase);
    }
    let up = s, down = s, averageUp = 0, averageDown = 0;
    for (const z of buffer) {
      up *= Math.exp(drift + diffusion * z);
      down *= Math.exp(drift - diffusion * z);
      averageUp += up / steps;
      averageDown += down / steps;
    }
    payoffs += Math.max(0, averageUp - k) + Math.max(0, averageDown - k);
  }
  return Math.exp(-pct(r) * t) * payoffs / paths;
}

const pretty = (value: number) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 5 }).format(value);
export const displayResult = (value: number, unit: string) => Number.isFinite(value) ? pretty(value) + (unit ? " " + unit : "") : "Undefined for these inputs";

const group = (name: string, definitions: Omit<Tool, "group">[]): Tool[] => definitions.map((entry) => ({ ...entry, group: name }));
function tool(slug: string, name: string, description: string, formula: string, fields: Field[], calculate: Tool["calculate"], unit = "", heavy = false) {
  return { slug, name, description, formula, fields, calculate, unit, heavy };
}

const equity = group("Equity & index options", [
  tool("european-call", "European call price", "Price an equity call under continuous dividends and volatility.", "C = S e^(−qT) Φ(d₁) − K e^(−rT) Φ(d₂)", callInputs, (v) => c(v, 1).pv),
  tool("european-put", "European put price", "Value the right to sell at the strike on the expiry date.", "P = K e^(−rT) Φ(−d₂) − S e^(−qT) Φ(−d₁)", callInputs, (v) => c(v, -1).pv),
  tool("american-put", "American put price", "Use a CRR tree to exercise when intrinsic exceeds continuation value.", "V = max[(K − S)⁺, e^(−rΔt) E(V′)]", callInputs, ([s,k,v,t,r,q]) => crr(s,k,pct(v),t,pct(r),pct(q),-1,true).pv),
  tool("option-delta", "Call delta", "Estimate the call price change for one unit of spot movement.", "Δ = e^(−qT) Φ(d₁)", callInputs, (v) => c(v, 1).delta),
  tool("option-vega", "Option vega", "Estimate the premium change per implied volatility point.", "ν₁ₚₜ = S e^(−qT) φ(d₁) √T / 100", callInputs, (v) => c(v, 1).vega, "/ vol point"),
]);
const exotics = group("Exotic & structured options", [
  tool("cash-digital-call", "Cash-or-nothing call", "Price a contract paying one unit of cash when the underlying finishes above strike.", "PV = e^(−rT) Φ(d₂)", callInputs, digital),
  tool("cash-digital-put", "Cash-or-nothing put", "Price a one-unit cash payout when the underlying finishes below strike.", "PV = e^(−rT) Φ(−d₂)", callInputs, (v) => Math.exp(-pct(v[4])*v[3])-digital(v)),
  tool("asset-digital-call", "Asset-or-nothing call", "Price one unit of the underlying delivered when the strike is exceeded.", "PV = S e^(−qT) Φ(d₁)", callInputs, (v) => v[0]*c(v,1).delta),
  tool("geometric-asian-call", "Geometric Asian call", "Price a continuously averaged geometric call under geometric Brownian motion.", "σᴳ = σ/√3; bᴳ = (r−q−σ²/2)/2 + σ²/6; C = BSM(S,K,σᴳ,r,r−bᴳ,T)", callInputs, ([s,k,v,t,r,q]) => {
    const sigma = pct(v), carry = (pct(r-q)-sigma*sigma/2)/2+sigma*sigma/6;
    return option(s,k,sigma/Math.sqrt(3),t,pct(r),pct(r)-carry,1).pv;
  }),
  tool("arithmetic-asian-call", "Arithmetic Asian call", "Estimate a discretely averaged option with 24 fixings and 10,000 antithetic paths.", "PV ≈ e^(−rT) × mean[(mean(S₁,…,S₂₄) − K)⁺]", callInputs, arithmeticAsian, "", true),
]);

const riskInputs = [cash("Portfolio value", 1000000), rate("Horizon volatility", 2), f("Positive loss quantile (z)", 1.645, 0, 5, 0.001)];
const risk = group("Portfolio risk", [
  tool("normal-var", "Normal value at risk", "Estimate a one-horizon loss threshold with zero mean and normally distributed changes.", "VaR = N σ z", riskInputs, ([n,s,z]) => n * Math.abs(pct(s)) * z),
  tool("normal-expected-shortfall", "Normal expected shortfall", "Estimate the average modeled loss beyond the selected normal quantile.", "ES = N σ φ(z) / (1 − Φ(z))", riskInputs, ([n,s,z]) => n*Math.abs(pct(s))*Math.exp(-z*z/2)/(Math.sqrt(2*Math.PI)*(1-normalCdf(z)))),
  tool("kelly-fraction", "Kelly fraction", "Calculate the growth-optimal stake for a binary payoff with known odds.", "f* = p − (1 − p)/b", [f("Win probability (%)", 55, 0, 100, 0.1), positive("Win-to-loss odds", 1)], ([p,b]) => 100*(pct(p)-(1-pct(p))/b), "%"),
  tool("sharpe-ratio", "Sharpe ratio", "Compare annualized excess return per unit of volatility.", "Sharpe = (R − Rf)/σ", [rate("Return", 12), rate("Risk-free return", 4), f("Volatility (%)", 16, 0.01, 200, 0.01)], ([r,rf,s]) => (r-rf)/s),
  tool("drawdown-recovery", "Drawdown recovery", "Calculate how much a portfolio must gain to recover a loss from its peak.", "Recovery = 1/(1 − drawdown) − 1", [f("Drawdown (%)", 35, 0, 99.9, 0.1)], ([d]) => 100*pct(d)/(1-pct(d)), "%"),
]);

const bond = [cash("Face amount", 1000), rate("Annual coupon", 6), rate("Yield", 5), count("Annual payments", 5, 50)];
const flows = ([par,c,y,n]: number[]) => Array.from({length:n}, (_,i) => ({ t:i+1, pv:par*(pct(c)+(i===n-1?1:0))/(1+pct(y))**(i+1) }));
const bonds = group("Fixed income", [
  tool("coupon-bond-price", "Coupon bond price", "Discount annual coupon and principal cashflows at the quoted yield.", "P = Σ CFₜ / (1 + y)ᵗ", bond, (v) => sum(flows(v).map(x=>x.pv))),
  tool("zero-bond-price", "Zero-coupon bond price", "Discount a single maturity payment at an annual effective yield.", "P = F / (1 + y)ᵀ", [bond[0],bond[2],years(5)], ([par,y,t]) => par/(1+pct(y))**t),
  tool("bond-macaulay-duration", "Macaulay duration", "Find the present-value-weighted average cashflow date.", "D = Σ t PV(CFₜ) / P", bond, (v) => sum(flows(v).map(x=>x.t*x.pv))/sum(flows(v).map(x=>x.pv)), "years"),
  tool("bond-dv01", "Bond DV01", "Estimate the positive value decline from a one-basis-point yield increase.", "DV01 = P(y) − P(y + 0.0001)", bond, (v) => sum(flows(v).map(x=>x.pv))-sum(flows([v[0],v[1],v[2]+0.01,v[3]]).map(x=>x.pv))),
  tool("bond-convexity", "Bond convexity", "Compute the second-order sensitivity of price to annualized yield.", "Convexity = Σ t(t+1) PV(CFₜ) / [P(1+y)²]", bond, (v) => sum(flows(v).map(x=>x.t*(x.t+1)*x.pv))/(sum(flows(v).map(x=>x.pv))*(1+pct(v[2]))**2), "years²"),
]);

const derivatives = group("Rates & credit derivatives", [
  tool("fra-settlement", "FRA settlement", "Value the net payment at the start of a simple-interest FRA accrual period.", "PVₛ = N α (F − K)/(1 + α F)", [cash("Notional",1e6),rate("Floating rate",5),rate("Fixed rate",4),years(.5)], ([n,r,k,t])=>n*t*pct(r-k)/(1+t*pct(r))),
  tool("swap-pvbp", "Swap annuity PVBP", "Compute one-basis-point coupon PV for a flat annual-discounting curve and annual payments.", "PVBP = 10⁻⁴ N Σ P(t)", [cash("Notional",1e6),rate("Flat rate",4),count("Years",5,50)], ([n,r,t])=>n/10000*sum(Array.from({length:t},(_,i)=>(1+pct(r))**(-i-1)))),
  tool("caplet-black", "Black caplet", "Price a positive-rate caplet with a user-supplied discounted accrual factor.", "PV = N P α [F Φ(d₁) − K Φ(d₂)]", [cash("Notional",1e6),positive("Forward (%)",4),positive("Strike (%)",4.2),positive("Volatility (%)",25),years(),f("Discounted accrual",.48,.001,1,.001)], ([n,F,k,v,t,a])=>swaption(pct(F),pct(k),pct(v),t,n*a,1,"black")!.pv),
  tool("credit-hazard-rate", "Credit hazard approximation", "Estimate a flat hazard from a spread and recovery assumption.", "λ ≈ spread / (1 − R)", [f("Spread (bps)",150,0,5000,1),f("Recovery (%)",40,0,99,1)], ([s,r])=>s/100/(1-pct(r)), "%"),
  tool("credit-default-probability", "Cumulative default probability", "Convert a constant hazard rate into a cumulative default probability.", "PD(T) = 1 − e^(−λT)", [f("Hazard (%)",2.5,0,100,.01),years(5)], ([h,t])=>100*-Math.expm1(-pct(h)*t), "%"),
]);

const carry = group("FX, commodities & futures", [
  tool("fx-forward", "FX forward outright", "Apply covered interest parity to flat continuously compounded interest rates.", "F = S e^[(rᵈ − rᶠ)T]", [cash("Spot",84.5),rate("Domestic rate",6.5),rate("Foreign rate",4.4),years()], ([s,d,f,t])=>s*Math.exp(pct(d-f)*t)),
  tool("fx-forward-points", "FX forward points", "Subtract spot from the covered-interest-parity outright.", "Points = (F − S) / pip size", [cash("Spot",84.5),rate("Domestic rate",6.5),rate("Foreign rate",4.4),years(),f("Pip size",.0001,.00001,1,.00001)], ([s,d,f,t,p])=>s*Math.expm1(pct(d-f)*t)/p,"pips"),
  tool("fx-option-call", "Garman–Kohlhagen call", "Price a European FX call with foreign funding as the carry yield.", "C = S e^(−rᶠT) Φ(d₁) − K e^(−rᵈT) Φ(d₂)", [cash("Spot",84.5),cash("Strike",85),callInputs[2],years(),rate("Domestic rate",6.5),rate("Foreign rate",4.4)], (v)=>c(v,1).pv),
  tool("commodity-futures-carry", "Commodity futures carry", "Project a futures price from financing, storage and convenience yield.", "F = S e^[(r + u − y)T]", [cash("Spot",85),rate("Financing",4),rate("Storage",2),rate("Convenience yield",1),years()], ([s,r,u,y,t])=>s*Math.exp(pct(r+u-y)*t)),
  tool("futures-roll-yield", "Futures roll yield", "Measure the relative curve gap for replacing a near contract with a farther contract.", "Roll = (Fnear − Ffar) / Ffar", [cash("Near contract",75),cash("Far contract",78)], ([a,b])=>100*(a-b)/b,"%"),
]);

const tax = group("Fee, tax & margin scenarios", [
  tool("turnover-fee", "Turnover-based fee", "Apply the broker or venue fee rate supplied in the inputs.", "Fee = turnover × bps / 10,000", [cash("Turnover",250000),f("Fee (bps)",3,0,1000,.01)], ([n,b])=>n*b/10000),
  tool("capital-gain-tax-scenario", "Capital gain tax scenario", "Estimate tax using your own allowance and effective rate.", "Tax = max(0, proceeds − cost − allowance) × rate", [cash("Proceeds",350000),cash("Cost basis",200000),f("Allowance",25000,0,1e9,1),f("User-supplied tax (%)",15,0,100,.1)], ([p,c,a,t])=>Math.max(0,p-c-a)*pct(t)),
  tool("turnover-stamp-scenario", "Stamp duty scenario", "Apply a supplied stamp duty rate to the chargeable trade value.", "Duty = chargeable value × rate", [cash("Chargeable value",100000),f("User-supplied duty (%)",.015,0,20,.001)], ([n,r])=>n*pct(r)),
  tool("margin-requirement", "Initial margin scenario", "Estimate posted margin from explicit base and add-on percentages.", "Margin = notional × (base % + add-on %)", [cash("Notional",500000),f("Base margin (%)",15,0,100,.1),f("Add-on margin (%)",3,0,100,.1)], ([n,a,b])=>n*pct(a+b)),
  tool("post-tax-yield", "Post-tax income yield", "Estimate the income yield left after a supplied tax rate.", "Net yield = gross yield × (1 − tax rate)", [rate("Gross yield",7.5),f("User-supplied tax (%)",30,0,100,.1)], ([y,t])=>y*(1-pct(t)),"%"),
]);

const corporate = group("Corporate finance", [
  tool("wacc", "Weighted cost of capital", "Blend equity cost and after-tax debt cost using financing weights.", "WACC = wₑ rₑ + (1 − wₑ) rᵈ (1 − tax)", [f("Equity weight (%)",60,0,100,.1),rate("Cost of equity",13),rate("Cost of debt",7),f("Tax rate (%)",25,0,100,.1)], ([w,e,d,t])=>pct(w)*e+(1-pct(w))*d*(1-pct(t)),"%"),
  tool("terminal-value", "Perpetuity terminal value", "Value a growing perpetuity when the discount rate exceeds growth.", "TV = FCF₁ / (WACC − g)", [cash("Next cashflow",250000),rate("Discount rate",12),rate("Perpetual growth",4)], ([f,d,g])=>d>g?f/pct(d-g):NaN),
  tool("roic-spread", "ROIC spread", "Compare return on invested capital with the required return.", "Spread = ROIC − WACC", [rate("ROIC",16),rate("WACC",10)], ([r,w])=>r-w,"percentage points"),
  tool("saas-magic-number", "SaaS magic number", "Annualize the change in quarterly revenue relative to prior acquisition spending.", "Magic number = 4 × (Q revenue − prior Q revenue) / prior Q S&M", [cash("Current quarterly revenue",400000),cash("Prior quarterly revenue",310000),cash("Prior quarter sales & marketing spend",300000)], ([a,b,s])=>4*(a-b)/s),
  tool("equity-dilution", "Equity financing dilution", "Calculate the ownership sold in a simple priced financing round.", "Dilution = new capital / (pre-money + new capital)", [cash("Pre-money value",3000000),cash("New capital",1000000)], ([p,n])=>100*n/(p+n),"%"),
]);

const wealth = group("Wealth, loans & retirement", [
  tool("loan-emi", "Loan EMI", "Calculate a fixed monthly payment on an amortizing loan.", "EMI = P r / [1 − (1+r)⁻ⁿ]", [cash("Principal",2500000),rate("Nominal annual loan rate",8.5),count("Months",240)], ([p,r,n])=>payment(p,pct(r)/12,n),"/ month"),
  tool("sip-future-value", "Monthly SIP future value", "Project a series of end-of-month deposits at a fixed nominal return.", "FV = M [(1+r)ⁿ − 1] / r", [cash("Monthly deposit",10000),rate("Nominal annual return",11),count("Months",120)], ([p,r,n])=>annuityFV(p,pct(r)/12,n)),
  tool("real-return", "Inflation-adjusted return", "Convert nominal performance into purchasing-power growth.", "Real return = (1 + nominal)/(1 + inflation) − 1", [rate("Nominal return",11),rate("Inflation",5)], ([n,i])=>100*((1+pct(n))/(1+pct(i))-1),"%"),
  tool("fire-corpus", "Retirement corpus target", "Estimate the starting portfolio implied by spending and an assumed withdrawal rate.", "Target = annual spending / withdrawal rate", [cash("Annual spending",900000),f("Withdrawal rate (%)",3.5,.1,25,.1)], ([s,r])=>s/pct(r)),
  tool("loan-to-value", "Loan-to-value ratio", "Compare outstanding principal with current collateral value.", "LTV = debt / collateral value", [cash("Debt",800000),cash("Collateral",1400000)], ([d,c])=>100*d/c,"%"),
]);

const crypto = group("Crypto & DeFi scenarios", [
  tool("funding-annualized", "Perpetual funding annualized", "Annualize a fixed 8-hour funding quote using simple carry.", "Annual funding = quote × 3 × 365", [f("8-hour funding (%)",.01,-1,1,.001)], ([r])=>r*3*365,"%"),
  tool("impermanent-loss", "Constant-product impermanent loss", "Compare a full-range, equal-value pool with holding both assets before fees.", "IL = 2√r / (1+r) − 1", [f("New / original relative price",2,.01,100,.01)], ([r])=>100*(2*Math.sqrt(r)/(1+r)-1),"%"),
  tool("stablecoin-depeg", "Stablecoin depeg loss", "Measure the change in position value using an explicit redemption price.", "Loss = units × (par − redemption price)", [cash("Units",50000),cash("Par",1),cash("Redemption price",.94)], ([n,p,r])=>n*(p-r)),
  tool("staking-compound-apy", "Staking compound APY", "Convert a nominal APR and compounding frequency into gross APY.", "APY = (1 + APR/n)ⁿ − 1", [rate("Nominal APR",8),count("Compounds per year",365,365)], ([r,n])=>100*Math.expm1(n*Math.log1p(pct(r)/n)),"%"),
  tool("crypto-dca-cost", "Two-buy average entry cost", "Calculate quantity-weighted average cost from two buys.", "Average = (q₁p₁ + q₂p₂)/(q₁+q₂)", [cash("First quantity",.1),cash("First price",60000),cash("Second quantity",.2),cash("Second price",50000)], ([a,p,b,q])=>(a*p+b*q)/(a+b)),
]);

export const tools = [...equity,...exotics,...risk,...bonds,...derivatives,...carry,...tax,...corporate,...wealth,...crypto,...expansion,...batchTwo,...batchThree,...batchFour,...strategyModels,...seriesTools,...batchFive,...forwardModels,...curveTools,...portfolioTools,...batchSix,...terminalTools,...severityTools,...regressionTools,...assetFinanceTools,...executionTools,...countTools,...scheduledBondTools,...attributionTools,...insuranceTools,...operatingBudgetTools];
export const groups = [...new Set(tools.map((entry) => entry.group))];
export const siblingTools = (entry: Tool) => tools.filter((other) => other.group === entry.group && other.slug !== entry.slug).slice(0, 4);
