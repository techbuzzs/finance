import type { Field, Tool } from "./catalog";
import { normalCdf, normalPdf, option } from "./models";
import { callPayoff as c, putPayoff as p, couponPrice, loanBalance, ordered, payment, poolOutput, solveMonotone } from "./financeKernels";

const f = (name: string, initial: number, min = 0, max = 1e9, step = .01): Field => ({ name, initial, min, max, step });
const pos = (name: string, initial: number) => f(name, initial, .01);
const pct = (name: string, initial: number) => f(`${name} (%)`, initial, -90, 100);
const share = (name: string, initial: number) => f(`${name} (%)`, initial, 0, 100);
const integer = (name: string, initial: number, max = 1200) => f(name, initial, 1, max, 1);
type Row = [string, string, string, string, Field[], Tool["calculate"], string?];
const group = (category: string, rows: Row[]): Tool[] => rows.map(([slug, name, description, formula, fields, calculate, unit = ""]) => ({ slug, name, description, formula, fields, calculate, unit, group: category }));
const years = f("Years", 1, .01, 50);
const bsm = [pos("Spot",100),pos("Strike",100),f("Volatility (%)",20,.01,300),years,pct("Risk-free rate",5),pct("Dividend yield",2)];
const bs = ([s,k,v,t,r,q]: number[], side: 1 | -1 = 1) => option(s,k,v/100,t,r/100,q/100,side);
const d1 = ([s,k,v,t,r,q]: number[]) => (Math.log(s/k)+(r/100-q/100+v*v/20000)*t)/(v/100*Math.sqrt(t));
const implied = (v: number[], side: 1 | -1) => {
  const [s,k,t,r,q,price] = v;
  const intrinsic = Math.max(side*(s*Math.exp(-q*t/100)-k*Math.exp(-r*t/100)),0);
  const upper = side === 1 ? s*Math.exp(-q*t/100) : k*Math.exp(-r*t/100);
  if (price < intrinsic || price >= upper) return NaN;
  if (price === intrinsic) return 0;
  return 100*solveMonotone(vol => option(s,k,vol,t,r/100,q/100,side).pv,price,1e-7,5);
};
const ivFields = [bsm[0],bsm[1],years,bsm[4],bsm[5],pos("Observed premium",10)];
const terminal = f("Terminal spot",110);
const strike = pos("Strike",100);
const premium = f("Premium paid",8);
const spreadFields = [terminal,pos("Low strike",95),pos("High strike",105),f("Net premium",4)];
const loan = [f("Principal",100000),share("Nominal annual rate",6),integer("Term months",120),f("Payments made",24,0,1200,1)];
const bond = [pos("Face value",1000),share("Annual coupon",5),integer("Coupon periods",10,100),integer("Coupons per year",2,12),pos("Dirty price",970)];

export const batchTwo: Tool[] = [
  ...group("Equity & index options", [
    ["call-implied-volatility","Call implied volatility","Invert a European BSM call quote. No solution is shown for invalid quotes or volatility above 500%.","Find σ such that BSM call(σ) = premium",ivFields,v=>implied(v,1),"%"],
    ["put-implied-volatility","Put implied volatility","Invert a European BSM put quote with continuous rates and dividends; solver range 0–500%.","Find σ such that BSM put(σ) = premium",ivFields,v=>implied(v,-1),"%"],
    ["option-gamma","European option gamma","Spot curvature shared by European calls and puts under BSM.","Γ = exp(−qT) φ(d1)/(S σ √T)",bsm,v=>bs(v).gamma],
    ["call-theta","European call theta","Calendar-day time decay under BSM, holding other inputs fixed.","Theta = annual BSM theta / 365",bsm,v=>bs(v).theta,"/ day"],
    ["put-theta","European put theta","Calendar-day put time decay under BSM, holding other inputs fixed.","Theta = annual BSM theta / 365",bsm,v=>bs(v,-1).theta,"/ day"],
    ["call-rho","European call rho","Call price sensitivity per one percentage-point increase in the continuous interest rate.","ρ = K T exp(−rT) N(d2) / 100",bsm,v=>v[1]*v[3]*Math.exp(-v[4]*v[3]/100)*normalCdf(d1(v)-v[2]/100*Math.sqrt(v[3]))/100],
    ["put-rho","European put rho","Put price sensitivity per one percentage-point increase in the continuous interest rate.","ρ = −K T exp(−rT) N(−d2) / 100",bsm,v=>-v[1]*v[3]*Math.exp(-v[4]*v[3]/100)*normalCdf(-d1(v)+v[2]/100*Math.sqrt(v[3]))/100],
    ["option-vanna","European option vanna","Change in delta per one percentage-point increase in volatility.","Vanna = −exp(−qT) φ(d1) d2 / (100 σ)",bsm,v=>-Math.exp(-v[5]*v[3]/100)*normalPdf(d1(v))*(d1(v)-v[2]/100*Math.sqrt(v[3]))/v[2]],
    ["option-volga","European option volga","Vega curvature per squared percentage point of volatility.","Volga = vega(per point) × d1 d2 / (100 σ)",bsm,v=>bs(v).vega*d1(v)*(d1(v)-v[2]/100*Math.sqrt(v[3]))/v[2]],
    ["call-risk-neutral-itm","Call risk-neutral exercise probability","BSM probability of finishing above strike under the pricing measure; not a forecast.","Probability = N(d2)",bsm,v=>100*bs(v).itm,"%"],
  ]),
  ...group("Exotic & structured options", [
    ["long-call-expiry","Long call expiry P&L","Per-share terminal P&L before financing, commissions and tax.","max(S−K,0) − premium",[terminal,strike,premium],([s,k,a])=>c(s,k)-a],
    ["long-put-expiry","Long put expiry P&L","Per-share terminal P&L before financing, commissions and tax.","max(K−S,0) − premium",[terminal,strike,premium],([s,k,a])=>p(s,k)-a],
    ["covered-call-expiry","Covered call expiry P&L","One share plus one short call, excluding dividends and financing.","S − entry − max(S−K,0) + premium",[terminal,pos("Stock entry",100),strike,f("Premium received",8)],([s,e,k,a])=>s-e-c(s,k)+a],
    ["protective-put-expiry","Protective put expiry P&L","One share plus one long put, excluding dividends and financing.","S − entry + max(K−S,0) − premium",[terminal,pos("Stock entry",100),strike,premium],([s,e,k,a])=>s-e+p(s,k)-a],
    ["bull-call-spread-expiry","Bull call spread expiry P&L","Long low-strike call and short high-strike call; low strike must be below high strike.","Call(low) − call(high) − debit",spreadFields,([s,l,h,a])=>l<h?c(s,l)-c(s,h)-a:NaN],
    ["bear-put-spread-expiry","Bear put spread expiry P&L","Long high-strike put and short low-strike put; low strike must be below high strike.","Put(high) − put(low) − debit",spreadFields,([s,l,h,a])=>l<h?p(s,h)-p(s,l)-a:NaN],
    ["long-straddle-expiry","Long straddle expiry P&L","Long call and put at one strike; premium is the combined debit.","|S−K| − total premium",[terminal,strike,f("Total premium",14)],([s,k,a])=>Math.abs(s-k)-a],
    ["long-strangle-expiry","Long strangle expiry P&L","Long lower-strike put and higher-strike call; strikes must increase.","Put(low) + call(high) − debit",spreadFields,([s,l,h,a])=>l<h?p(s,l)+c(s,h)-a:NaN],
    ["call-butterfly-expiry","Call butterfly expiry P&L","Long wing calls and two short middle calls. Wing distance creates equal strike spacing.","Call(K−w) − 2 call(K) + call(K+w) − debit",[terminal,strike,pos("Wing distance",10),f("Net debit",3)],([s,k,w,a])=>k>w?c(s,k-w)-2*c(s,k)+c(s,k+w)-a:NaN],
    ["iron-condor-expiry","Iron condor expiry P&L","Long outer wings and short inner put/call; four strikes must strictly increase.","Put(K1) − put(K2) − call(K3) + call(K4) + credit",[terminal,pos("K1 long put",85),pos("K2 short put",95),pos("K3 short call",105),pos("K4 long call",115),f("Net credit",4)],([s,a,b,d,e,x])=>ordered([a,b,d,e])?p(s,a)-p(s,b)-c(s,d)+c(s,e)+x:NaN],
  ]),
  ...group("Portfolio risk", [
    ["portfolio-beta","Two-asset portfolio beta","Weighted beta for a fully invested two-asset portfolio.","βp = w β1 + (1−w) β2",[share("Asset 1 weight",60),f("Asset 1 beta",1.2,-10,10),f("Asset 2 beta",.6,-10,10)],([w,a,b])=>w/100*a+(1-w/100)*b],
    ["portfolio-expected-return","Two-asset expected return","Combine user-supplied expected returns with fixed weights.","E[R] = w R1 + (1−w) R2",[share("Asset 1 weight",60),pct("Asset 1 return",10),pct("Asset 2 return",4)],([w,a,b])=>w/100*a+(1-w/100)*b,"%"],
    ["minimum-variance-weight","Two-asset minimum-variance weight","Unconstrained weight; values outside 0–100% require shorting. Identical risks can make the optimum undefined.","w1 = (σ2²−ρσ1σ2)/(σ1²+σ2²−2ρσ1σ2)",[pos("Asset 1 volatility (%)",20),pos("Asset 2 volatility (%)",10),f("Correlation",.3,-1,1,.01)],([a,b,r])=>(a*a+b*b-2*r*a*b)>1e-12?100*(b*b-r*a*b)/(a*a+b*b-2*r*a*b):NaN,"%"],
    ["risk-parity-weight","Two-asset risk parity weight","Positive two-asset equal risk-contribution weights based on inverse volatility; excludes degenerate zero-risk portfolios.","w1 = σ2 / (σ1 + σ2)",[pos("Asset 1 volatility (%)",20),pos("Asset 2 volatility (%)",10)],([a,b])=>100*b/(a+b),"%"],
    ["treynor-ratio","Treynor ratio","Excess return as a decimal per unit beta; zero beta is undefined.","(return − risk-free) / beta",[pct("Return",12),pct("Risk-free",4),f("Beta",1.1,-10,10)],([r,f,b])=>b===0?NaN:(r-f)/100/b],
    ["jensen-alpha","Jensen alpha","Realized return less CAPM-implied return using matched measurement horizons.","α = Rp − [Rf + β(Rm−Rf)]",[pct("Portfolio return",12),pct("Risk-free",4),pct("Market return",10),f("Beta",1.1,-10,10)],([r,f,m,b])=>r-f-b*(m-f),"%"],
    ["active-return","Active return","Portfolio minus benchmark performance over the same horizon.","Active return = portfolio return − benchmark return",[pct("Portfolio return",12),pct("Benchmark return",10)],([a,b])=>a-b,"percentage points"],
    ["volatility-time-scaling","Volatility horizon scaling","Square-root-of-time scaling assumes independent, stationary returns.","σh = σannual √(days / trading days)",[share("Annual volatility",20),integer("Horizon days",10,3650),integer("Trading days per year",252,366)],([v,d,n])=>v*Math.sqrt(d/n),"%"],
    ["position-risk-budget","Stop-based position size","Position units from a loss budget and positive entry-to-stop distance; gaps and slippage are excluded.","Units = equity × risk fraction / |entry−stop|",[f("Account equity",100000),share("Risk budget",1),pos("Entry price",100),pos("Stop price",95)],([e,r,a,b])=>a===b?NaN:e*r/100/Math.abs(a-b),"units"],
    ["drawdown-percentage","Peak-to-current drawdown","Nonnegative loss from a peak; current value above the supplied peak is invalid.","Drawdown = (peak−current) / peak",[pos("Peak value",100000),f("Current value",80000)],([a,b])=>b<=a?100*(a-b)/a:NaN,"%"],
  ]),
  ...group("Fixed income", [
    ["bond-yield-to-maturity","Bond yield to maturity","Solve a level-coupon bond on a coupon date. No accrued stub; nominal annual yield. Search range −50% to 500%.","Price = Σ coupon/(1+y/m)^i + face/(1+y/m)^N",bond,([a,c,n,m,v])=>100*solveMonotone(y=>couponPrice(a,c/100,y,n,m),v,-.5,5),"%"],
    ["zero-bond-yield","Zero-coupon annual yield","Effective annual yield from face, price and remaining years.","y = (face/price)^(1/T) − 1",[pos("Face",1000),pos("Price",800),years],([a,v,t])=>100*((a/v)**(1/t)-1),"%"],
    ["treasury-bill-discount-yield","Bill bank-discount yield","Money-market quote using face value and an assumed 360-day basis.","Discount yield = (face−price)/face × 360/days",[pos("Face",10000),pos("Price",9875),integer("Days",90,366)],([a,v,d])=>100*(a-v)/a*360/d,"%"],
    ["treasury-bill-investment-yield","Bill simple investment yield","Simple return on purchase price annualized on a supplied day basis; not a long-bill regulatory convention.","Yield = (face−price)/price × basis/days",[pos("Face",10000),pos("Price",9875),integer("Days",90,366),integer("Day basis",365,366)],([a,v,d,b])=>100*(a-v)/v*b/d,"%"],
    ["bond-holding-period-return","Bond holding-period return","Price gain plus coupons received divided by starting dirty price; excludes reinvestment.","HPR = (end price − start price + income)/start price",[pos("Start dirty price",970),f("End dirty price",990),f("Coupon income",50)],([a,b,c])=>100*(b-a+c)/a,"%"],
    ["bond-breakeven-inflation","Breakeven inflation approximation","Nominal yield less real yield; liquidity and risk-premium effects are excluded.","Breakeven ≈ nominal yield − real yield",[pct("Nominal yield",4.5),pct("Real yield",2)],([a,b])=>a-b,"%"],
    ["bond-hedge-dv01","DV01 hedge units","Fractional hedge units needed for an offsetting rate sensitivity; choose the opposite exposure direction.","Units = portfolio DV01 / hedge DV01 per unit",[f("Portfolio DV01",5000),pos("Hedge unit DV01",80)],([a,b])=>a/b,"units"],
    ["bond-effective-duration","Effective duration","Central price difference under symmetric yield shocks; shocked prices must use the same instrument model.","Deff = (Pdown−Pup)/(2 P0 Δy)",[pos("Base price",100),f("Price after lower yield",101),f("Price after higher yield",99),pos("Yield shock (bps)",20)],([a,b,c,d])=>(b-c)/(2*a*d/10000),"years"],
    ["bond-effective-convexity","Effective convexity","Second central price difference from symmetric rate shocks.","Ceff = (Pdown+Pup−2P0)/(P0 Δy²)",[pos("Base price",100),f("Price after lower yield",101.02),f("Price after higher yield",99.02),pos("Yield shock (bps)",20)],([a,b,c,d])=>(b+c-2*a)/(a*(d/10000)**2)],
    ["fisher-nominal-yield","Fisher nominal yield","Combine real yield and inflation under multiplicative compounding.","1+nominal = (1+real)(1+inflation)",[pct("Real yield",2),pct("Inflation",3)],([r,i])=>100*((1+r/100)*(1+i/100)-1),"%"],
  ]),
  ...group("Rates & credit derivatives", [
    ["continuous-discount-factor","Continuous discount factor","Flat continuously compounded rate discounting.","DF = exp(−rT)",[pct("Continuous rate",5),years],([r,t])=>Math.exp(-r*t/100)],
    ["simple-discount-factor","Simple discount factor","Money-market discount factor; 1+rT must be positive.","DF = 1/(1+rT)",[pct("Simple rate",5),years],([r,t])=>1+r*t/100>0?1/(1+r*t/100):NaN],
    ["discount-implied-zero-rate","Discount-implied zero rate","Recover a continuous zero rate from a positive discount factor.","r = −ln(DF)/T",[pos("Discount factor",.95),years],([d,t])=>-100*Math.log(d)/t,"%"],
    ["discount-implied-forward","Discount-implied forward rate","Simple forward between two ordered maturities from positive discount factors.","F = [DF(t1)/DF(t2)−1]/(t2−t1)",[f("Start years",1,.01,50),f("End years",2,.01,50),pos("Start discount",.96),pos("End discount",.91)],([a,b,d,e])=>b>a?100*(d/e-1)/(b-a):NaN,"%"],
    ["forward-rate-agreement-payoff","FRA end-period payoff","Undiscounted long-rate FRA payment at period end, before settlement discounting.","Payoff = notional × (fixing−strike) × accrual",[f("Notional",1000000),pct("Fixing",6),pct("Strike",5),f("Accrual years",.25,.01,5)],([n,r,k,t])=>n*(r-k)/100*t],
    ["swap-fixed-leg-pv","Fixed swap leg present value","Value a coupon-only fixed leg using an externally supplied discounted accrual annuity.","PV = notional × fixed rate × annuity",[f("Notional",1000000),pct("Fixed rate",4),pos("Discounted accrual annuity",4.4)],([n,r,a])=>n*r/100*a],
    ["swap-par-rate","Swap par rate from discounts","Single-curve par rate with no principal exchanges; annuity uses the same payment schedule.","Par rate = (DFstart−DFend)/annuity",[pos("Start discount",1),pos("End discount",.8),pos("Discounted accrual annuity",4.4)],([a,b,c])=>100*(a-b)/c,"%"],
    ["cds-flat-spread","Flat-hazard CDS spread approximation","Continuous-premium approximation, excluding accrual and discrete payment effects.","Spread ≈ hazard × (1−recovery)",[share("Annual hazard",2),share("Recovery",40)],([h,r])=>h*100*(1-r/100),"bps"],
    ["conditional-default-probability","Conditional default probability","Constant hazard default probability over an interval conditional on survival to its start.","PD = 1−exp(−hazard × interval)",[share("Annual hazard",2),years],([h,t])=>-100*Math.expm1(-h*t/100),"%"],
    ["risky-zero-bond-pv","Risky zero recovery-at-maturity PV","Defaulted principal recovers at maturity; constant hazard and continuous risk-free discounting.","PV = face exp(−rT)[survival + recovery(1−survival)]",[f("Face",1000),pct("Risk-free rate",4),share("Annual hazard",2),share("Recovery",40),years],([a,r,h,v,t])=>a*Math.exp(-r*t/100)*(Math.exp(-h*t/100)+v/100*(-Math.expm1(-h*t/100)))],
  ]),
  ...group("FX, commodities & futures", [
    ["fx-cross-rate","FX cross rate","Both quotes must be units of the same quote currency per one base unit.","B per A = quote per A / quote per B",[pos("Quote per A",1.1),pos("Quote per B",1.25)],([a,b])=>a/b],
    ["fx-inverse-quote","Inverse FX quote","Invert a positive exchange rate and its base/quote convention.","Inverse = 1 / quote",[pos("Quote",1.1)],([a])=>1/a],
    ["fx-conversion-spread","FX conversion after spread","Apply a percentage haircut to a quote-per-base conversion.","Proceeds = base amount × quote × (1−spread)",[f("Base amount",10000),pos("Quote per base",1.1),share("Spread",.5)],([a,q,s])=>a*q*(1-s/100)],
    ["fx-pip-value","FX pip value in quote currency","Value one pip for a supplied base notional and pip increment.","Pip value = base notional × pip size",[f("Base notional",100000),f("Pip size",.0001,.00001,1,.00001)],([n,p])=>n*p],
    ["fx-forward-premium-annualized","FX forward premium annualized","Simple annualized forward premium from comparable spot and forward quotes.","Premium = (forward/spot−1)/T",[pos("Spot",1.1),pos("Forward",1.12),years],([s,f,t])=>100*(f/s-1)/t,"%"],
    ["fx-forward-mark-to-market","FX forward mark-to-market","Long base-currency forward value in quote currency using the current forward and quote discount factor.","PV = base notional × (current forward−strike) × quote DF",[f("Base notional",100000),pos("Current forward",1.12),pos("Contract strike",1.1),pos("Quote discount factor",.96)],([n,f,k,d])=>n*(f-k)*d],
    ["futures-long-pnl","Long futures P&L","Linear futures price movement before commissions, daily cash-flow interest and currency conversion.","P&L = contracts × multiplier × (exit−entry)",[integer("Contracts",5),pos("Multiplier",50),f("Entry price",5000,-1e6),f("Exit price",5100,-1e6)],([n,m,a,b])=>n*m*(b-a)],
    ["futures-basis","Futures basis","Basis defined explicitly as futures minus spot.","Basis = futures − spot",[f("Futures price",102,-1e6),f("Spot price",100,-1e6)],([f,s])=>f-s],
    ["commodity-convenience-yield","Implied convenience yield","Infer continuous convenience yield from a positive spot/forward and financing plus storage rates.","y = r + storage − ln(F/S)/T",[pos("Spot",80),pos("Forward",82),pct("Financing rate",5),pct("Storage rate",2),years],([s,f,r,u,t])=>r+u-100*Math.log(f/s)/t,"%"],
    ["minimum-variance-hedge-ratio","Minimum-variance futures hedge ratio","Regression hedge ratio using matched-horizon spot and futures return volatilities.","h = correlation × spot volatility / futures volatility",[f("Correlation",.9,-1,1),pos("Spot volatility (%)",20),pos("Futures volatility (%)",18)],([r,s,f])=>r*s/f],
  ]),
  ...group("Fee, tax & margin scenarios", [
    ["round-trip-trading-cost","Round-trip trading cost","User-supplied commission rates and fixed fees applied to entry and exit notionals.","Cost = (entry+exit) × fee rate + 2 × fixed fee",[f("Entry notional",10000),f("Exit notional",11000),share("Fee rate",.1),f("Fixed fee per leg",2)],([a,b,r,f])=>(a+b)*r/100+2*f],
    ["break-even-sale-price","Break-even sale price after fees","Solve the sale price covering purchase cost and percentage entry/exit fees; exit fee must be below 100%.","Sale = entry × (1+buy fee)/(1−sell fee)",[pos("Entry price",100),share("Buy fee",.1),share("Sell fee",.1)],([e,b,s])=>s<100?e*(1+b/100)/(1-s/100):NaN],
    ["net-capital-gain","Net capital gain after allowance","Scenario tax on positive gains above a user-defined allowance, with no loss credit.","Net = gain − max(gain−allowance,0) × tax rate",[f("Gross gain",10000,-1e9),f("Allowance",1000),share("Tax rate",20)],([g,a,r])=>g-Math.max(g-a,0)*r/100],
    ["tax-equivalent-yield","Tax-equivalent yield","Taxable yield matching a tax-free yield at a supplied marginal rate below 100%.","Equivalent yield = tax-free yield/(1−tax rate)",[pct("Tax-free yield",4),share("Tax rate",30)],([y,t])=>t<100?y/(1-t/100):NaN,"%"],
    ["gross-up-net-income","Gross income for net target","Flat-rate gross-up scenario, excluding allowances and brackets; tax rate must be below 100%.","Gross = net/(1−tax rate)",[f("Net target",50000),share("Tax rate",25)],([n,t])=>t<100?n/(1-t/100):NaN],
    ["margin-leverage","Effective account leverage","Gross exposure divided by positive account equity.","Leverage = gross exposure / equity",[f("Gross exposure",250000),pos("Account equity",50000)],([a,e])=>a/e,"×"],
    ["maintenance-margin-surplus","Maintenance margin surplus","Equity less a scenario maintenance requirement, before broker offsets.","Surplus = equity − gross exposure × maintenance rate",[f("Equity",50000),f("Gross exposure",200000),share("Maintenance rate",20)],([e,n,m])=>e-n*m/100],
    ["long-margin-call-price","Long stock margin-call price","Fixed debit balance with no interest; equity/value equals maintenance threshold below 100%.","Call price = debit/[shares × (1−maintenance)]",[f("Debit balance",5000),pos("Shares",100),share("Maintenance rate",25)],([d,n,m])=>m<100?d/(n*(1-m/100)):NaN],
    ["short-margin-call-price","Short stock margin-call price","Fixed cash credit including proceeds; (credit−liability)/liability equals maintenance threshold.","Call price = cash credit/[shares × (1+maintenance)]",[f("Cash credit",15000),pos("Shares short",100),share("Maintenance rate",30)],([c,n,m])=>c/(n*(1+m/100))],
    ["fee-drag-future-value","Compounded annual fee drag","Difference between gross growth and growth after an annual return haircut; no taxes or cash flows.","Drag = principal[(1+r)^T−(1+r−fee)^T]",[f("Principal",100000),pct("Gross return",7),share("Annual fee",1),years],([a,r,f,t])=>1+(r-f)/100>0?a*((1+r/100)**t-(1+(r-f)/100)**t):NaN],
  ]),
  ...group("Corporate finance", [
    ["current-ratio","Current ratio","Current assets divided by positive current liabilities.","Current assets / current liabilities",[f("Current assets",200000),pos("Current liabilities",100000)],([a,b])=>a/b,"×"],
    ["quick-ratio","Quick ratio","Exclude inventory from current assets; inventory cannot exceed current assets.","(current assets−inventory)/current liabilities",[f("Current assets",200000),f("Inventory",60000),pos("Current liabilities",100000)],([a,i,l])=>i<=a?(a-i)/l:NaN,"×"],
    ["cash-ratio","Cash ratio","Cash and cash equivalents divided by current liabilities.","Cash / current liabilities",[f("Cash and equivalents",50000),pos("Current liabilities",100000)],([a,b])=>a/b,"×"],
    ["gross-profit-margin","Gross profit margin","Revenue less cost of goods sold relative to positive revenue.","(revenue−COGS)/revenue",[pos("Revenue",1000000),f("Cost of goods sold",600000)],([r,c])=>100*(r-c)/r,"%"],
    ["operating-profit-margin","Operating profit margin","Operating income as a share of revenue; negative operating income is supported.","Operating income / revenue",[f("Operating income",150000,-1e9),pos("Revenue",1000000)],([a,b])=>100*a/b,"%"],
    ["interest-coverage","Interest coverage","EBIT relative to positive interest expense; negative EBIT indicates uncovered interest.","EBIT / interest expense",[f("EBIT",150000,-1e9),pos("Interest expense",30000)],([a,b])=>a/b,"×"],
    ["debt-service-coverage","Debt service coverage","Cash available for debt service divided by scheduled principal plus interest.","Cash available / (principal due + interest due)",[f("Cash available",150000,-1e9),f("Principal due",70000),f("Interest due",30000)],([a,b,c])=>b+c>0?a/(b+c):NaN,"×"],
    ["cash-conversion-cycle","Cash conversion cycle","User-supplied turnover days; negative cycles are possible.","CCC = inventory days + receivable days − payable days",[f("Inventory days",60),f("Receivable days",30),f("Payable days",45)],([i,r,p])=>i+r-p,"days"],
    ["break-even-unit-sales","Break-even unit sales","Fractional units to cover fixed costs; price must exceed variable cost. Round up for whole-unit planning.","Units = fixed cost/(unit price−unit variable cost)",[f("Fixed cost",100000),pos("Unit price",50),f("Unit variable cost",30)],([f,p,v])=>p>v?f/(p-v):NaN,"units"],
    ["free-cash-flow-to-firm","Free cash flow to firm","Unlevered operating cash flow using supplied tax and working-capital assumptions.","FCFF = EBIT(1−tax)+D&A−capex−ΔNWC",[f("EBIT",200000,-1e9),share("Tax rate",25),f("Depreciation and amortization",30000),f("Capital expenditure",50000),f("Working capital increase",10000,-1e9)],([e,t,d,c,w])=>e*(1-t/100)+d-c-w],
  ]),
  ...group("Wealth, loans & retirement", [
    ["loan-outstanding-balance","Loan outstanding balance","Balance immediately after a specified scheduled payment. Payments made cannot exceed the term.","Balance = payment × annuity factor for remaining months",loan,([a,r,n,k])=>loanBalance(a,r/1200,n,k)],
    ["loan-principal-repaid","Loan principal repaid","Cumulative scheduled principal repayment with no extra payments or fees.","Principal repaid = initial principal − remaining balance",loan,([a,r,n,k])=>a-loanBalance(a,r/1200,n,k)],
    ["loan-interest-paid-to-date","Loan interest paid to date","Cumulative interest in scheduled payments; payments made cannot exceed term.","Interest = payments made × payment − principal repaid",loan,([a,r,n,k])=>k*payment(a,r/1200,n)-a+loanBalance(a,r/1200,n,k)],
    ["loan-affordable-principal","Affordable loan principal","Present value of a monthly payment budget at a fixed nominal annual rate.","Principal = payment × [1−(1+r)^−n]/r",[f("Monthly budget",1000),share("Nominal annual rate",6),integer("Months",120)],([a,r,n])=>r===0?a*n:a*(-Math.expm1(-n*Math.log1p(r/1200)))/(r/1200)],
    ["loan-balloon-payment","Loan balloon balance","Remaining debt after fixed monthly payments; negative balance means overpayment in this simple cash-flow model.","Balance = P(1+r)^n − payment[(1+r)^n−1]/r",[f("Principal",100000),share("Nominal annual rate",6),integer("Months",60),f("Monthly payment",1000)],([a,r,n,m])=>r===0?a-m*n:a*Math.exp(n*Math.log1p(r/1200))-m*Math.expm1(n*Math.log1p(r/1200))/(r/1200)],
    ["annuity-due-future-value","Beginning-of-month savings value","Monthly contributions invested at the start of each month with a constant nominal annual return.","FV = contribution × [(1+r)^n−1]/r × (1+r)",[f("Monthly contribution",1000),pct("Nominal annual return",6),integer("Months",120)],([a,r,n])=>r===0?a*n:a*Math.expm1(n*Math.log1p(r/1200))/(r/1200)*(1+r/1200)],
    ["growing-annuity-present-value","Growing annuity present value","Annual end-period payments growing at a constant rate; first payment is next year.","PV = C/(r−g) × [1−((1+g)/(1+r))^n]",[f("First payment",10000),pct("Discount rate",7),pct("Payment growth",3),integer("Years",20,100)],([a,r,g,n])=>Math.abs(r-g)<1e-10?a*n/(1+r/100):a/((r-g)/100)*(-Math.expm1(n*(Math.log1p(g/100)-Math.log1p(r/100))))],
    ["retirement-annuity-income","Finite-horizon retirement income","Constant annual end-year withdrawal that exhausts the starting balance at a fixed effective return.","Withdrawal = portfolio × r/[1−(1+r)^−n]",[f("Portfolio",1000000),pct("Annual return",4),integer("Withdrawal years",30,100)],([a,r,n])=>payment(a,r/100,n)],
    ["emergency-fund-months","Emergency fund runway","Liquid reserves divided by a positive monthly spending estimate.","Months = reserves / monthly expenses",[f("Liquid reserves",30000),pos("Monthly expenses",5000)],([a,b])=>a/b,"months"],
    ["savings-rate","Household savings rate","Net income remaining after expenses; negative values indicate spending above income.","Savings rate = (net income−expenses)/net income",[pos("Monthly net income",8000),f("Monthly expenses",5000)],([a,b])=>100*(a-b)/a,"%"],
  ]),
  ...group("Crypto & DeFi scenarios", [
    ["constant-product-swap-output","Constant-product swap output","Two-reserve pool exact-input quote with an input fee; no transfer taxes or concentrated liquidity.","Output = Y × input(1−fee)/[X+input(1−fee)]",[pos("Input reserve",100),pos("Output reserve",200000),f("Input amount",1),share("Input fee",.3)],([x,y,a,f])=>poolOutput(x,y,a,f/100)],
    ["constant-product-price-impact","Constant-product execution price impact","Shortfall of average output per input relative to initial spot, including input fees.","Impact = 1 − output/[input × (Y/X)]",[pos("Input reserve",100),pos("Output reserve",200000),pos("Input amount",1),share("Input fee",.3)],([x,y,a,f])=>100*(1-poolOutput(x,y,a,f/100)/(a*y/x)),"%"],
    ["constant-product-required-input","Constant-product required input","Gross input for a desired exact output; output must be below the reserve and fee below 100%.","Input = X × output/[(Y−output)(1−fee)]",[pos("Input reserve",100),pos("Output reserve",200000),f("Desired output",1000),share("Input fee",.3)],([x,y,a,f])=>a<y&&f<100?x*a/((y-a)*(1-f/100)):NaN],
    ["liquidity-provider-pool-share","Liquidity provider pool share","Ownership after a proportional two-sided deposit valued in one currency; excludes minting fees.","Share = deposit/(existing pool value+deposit)",[f("Existing pool value",1000000),f("Deposit value",10000)],([v,a])=>v+a>0?100*a/(v+a):NaN,"%"],
    ["liquidity-provider-fee-income","Liquidity provider fee income","Scenario fee allocation with constant pool share and all fees paid to providers.","Income = volume × fee rate × pool share",[f("Trading volume",1000000),share("Trading fee",.3),share("Pool ownership",1)],([v,f,s])=>v*f*s/10000],
    ["crypto-collateral-health-factor","Collateral health factor","Single collateral and debt scenario; liquidation threshold is supplied by the user.","Health = collateral value × liquidation threshold / debt",[f("Collateral value",15000),share("Liquidation threshold",80),pos("Debt value",10000)],([c,t,d])=>c*t/100/d,"×"],
    ["crypto-liquidation-price","Collateral liquidation price","Single collateral asset and fixed quote-currency debt; ignores fees, interest and other collateral.","Price = debt/(collateral units × liquidation threshold)",[f("Debt",10000),pos("Collateral units",10),f("Liquidation threshold (%)",80,.01,100)],([d,n,t])=>d/(n*t/100)],
    ["perpetual-funding-payment","Perpetual funding payment","Positive rate means the modeled long pays. Fixed notional and rate across all intervals.","Long payment = notional × funding rate × intervals",[f("Notional",100000),pct("Rate per interval",.01),integer("Intervals",3)],([n,r,k])=>n*r/100*k],
    ["staking-dilution-adjusted-return","Staking dilution-adjusted return","Token reward growth adjusted for total supply growth; no market-price prediction.","Real token share return = (1+reward)/(1+supply growth) − 1",[pct("Reward rate",8),pct("Supply growth",5)],([r,i])=>100*((1+r/100)/(1+i/100)-1),"%"],
    ["network-transaction-fee","Network transaction fee","Gas used times price in gwei times native-token price; excludes extra chain-specific data fees.","Fee = gas × gwei × 10⁻⁹ × token price",[f("Gas used",21000,0,1e9,1),f("Gas price (gwei)",20),f("Native token price",3000)],([g,p,v])=>g*p*1e-9*v],
  ]),
];
