# Functional guide

## Workbench

Choose a desk in the asset switcher. Use a factory preset, drag a slider, enter a number, or select a model. Numeric fields apply on Enter or when focus leaves the field.

| Desk | What to inspect |
| --- | --- |
| FX | Forward outright and points, Garman–Kohlhagen premium, spot delta, vega, and the 25Δ smile. |
| Equity options | European and American values, BSM Greeks, terminal probability and cone, the time-value gap, and the American exercise boundary. |
| Interest rate swaps | Move a zero-rate node vertically or use an equivalent input. Inspect par rate, signed DV01, key-rate DV01, and the fixed and floating legs. |
| Cross-currency | Set the foreign curve, current and locked FX, and receive-leg basis. Inspect the USD MTM, basis PV01, and principal and coupon exchanges. |
| European swaptions | Choose payer or receiver and Black-76 or Bachelier. Inspect the forward distribution, annuity PVBP, and premium sensitivity to annuity. |
| Bermudan swaptions | Move over the eligible exercise nodes to read the immediate payoff and continuation value. Compare the total premium with the best single-exercise alternative. |

The stress deck shows the shocked valuation and change from the current scenario. The base deal stays available for another stress. The ±100 bp shock bumps the domestic zero curve or funding rate. Both curves move for cross-currency swaps. The ±10% spot shock uses the current quote. Lognormal volatility shocks use five percentage points. Absolute-rate volatility shocks use a 5% proportional move.

**Save Deal** stores a named scenario with its curve and model. **Export JSON** creates a backup of every desk and saved deal. **Import JSON** transfers that state across origins or devices. **Reset** clears the lab state. **Share Pricing Card** creates a PNG containing the charts, valuation and risk readout.

## Calculator directory

Open **Browse 1000 calculators** to search by name or filter by category. Every calculator has a stable page, formula, worked example, sensitivity plot and table, and four sibling links. Enter your own assumptions for rates, fees, taxes, and margins. The directory’s tax calculators apply supplied rates and allowances.

Theme selection and optional audio live in the header. The static app and its calculators work offline after service-worker installation. Network registry, support destinations and analytics require connectivity.

## Expanded finance calculations

The library now includes savings targets, compounding and purchasing power, loan interest, bond accrual and duration, credit loss and survival, corporate valuation and customer economics, portfolio risk ratios, and FX hedge sizing. Input labels state units and compounding assumptions. Contract counts are fractional sizing estimates.

## December 6 expansion: 180 calculators

Added 100 calculators, ten in each existing category:

| Category | New capabilities |
| --- | --- |
| Equity & index options | Call/put implied volatility, gamma, theta, rho, vanna, volga, risk-neutral call exercise probability |
| Exotic & structured options | Expiry P&L for calls, puts, covered calls, protective puts, vertical spreads, straddles, strangles, butterflies and iron condors |
| Portfolio risk | Two-asset beta/return/weights, Treynor ratio, Jensen alpha, active return, horizon volatility, stop-based sizing and drawdown |
| Fixed income | Coupon-bond yield solving, zero and bill yields, holding return, breakeven inflation, DV01 hedge units and effective sensitivities |
| Rates & credit derivatives | Discount/zero/forward conversions, FRA end payment, fixed-leg PV, par swap rate, flat-hazard CDS and risky zero valuation |
| FX, commodities & futures | Cross/inverse quotes, conversion spread, pip value, forward premium and MTM, futures P&L/basis, convenience yield and hedge ratio |
| Fee, tax & margin scenarios | Round-trip cost, fee breakeven, allowance/gross-up scenarios, equivalent yield, leverage, margin calls and fee drag |
| Corporate finance | Liquidity and profit ratios, interest/debt coverage, cash cycle, unit breakeven and FCFF |
| Wealth, loans & retirement | Loan balances and paid principal/interest, affordability, balloons, annuity calculations, retirement income and household runway |
| Crypto & DeFi scenarios | Constant-product swaps/inverse/impact, pool ownership/fees, collateral health/liquidation, funding, dilution and gas fees |

Option strategy results are per share at expiry, excluding financing, dividends, fees and taxes unless explicitly included. Multiply by the applicable contract size yourself. These strategies appear in the structured-options category; they are not exotic pricing models. Implied volatility uses European BSM and rejects unsupported quotes rather than returning a boundary estimate. The 500% upper solver limit is explicit in each model description.

Each calculator explains domain requirements above its inputs. Invalid strike/date ordering, zero denominators and unbracketed numerical roots show **Undefined for these inputs**, with guidance; pricing-card export is disabled for that result. Reset restores the worked example. Loan payment counts cannot exceed the term. Coupon-bond yield assumes settlement exactly on a coupon date. The DeFi pool tools model full-range constant-product reserves and supplied fee rates, without on-chain reads.

To open locally, follow the [README](../README.md). Search or choose a category to navigate the 600 tools. Deployment is deferred.

## December 6 next batch: 300 calculators

Added another 120 calculators. The [generated inventory](catalog-inventory.md) lists every implemented route and its default result.

| Category | Added | Capabilities |
| --- | ---: | --- |
| Corporate finance | 30 | ROE/ROA/DuPont, profit margins, debt ratios, share valuation, dividends, retention growth, FCFE, working capital and turnover days |
| Wealth, loans & retirement | 25 | Rental-property operating income and returns, sale proceeds, rate conversions, payoff timing, extra-payment savings, refinancing, retirement runway and growing deposits |
| Fixed income | 20 | Coupon/settlement conversions, yield to call, approximate yield, portfolio duration, zero/perpetuity sensitivities, reinvestment, repo and collateral haircuts |
| Portfolio risk | 15 | Trade expectancy, payoff and profit ratios, loss streaks, tracking error, covariance/beta, allocation turnover and risk contributions |
| FX, commodities & futures | 15 | Execution shortfall, round-trip spread loss, partial hedging, deposit carry, triangular cycles, tick/notional exposure, financing and calendar spreads |
| Rates & credit derivatives | 15 | Forward/zero-rate conventions, simple/continuous conversion, FRA strike inversion, swap coupon sensitivity, overnight compounding and credit-loss scenarios |

Property calculations use annual income and expenses. NOI excludes debt service and capital expenditure; cash-on-cash return includes debt service. Loan extra-payment savings include a smaller final payment. Payoff/runway tools report fractional period estimates and return undefined when the payment does not exceed interest, including portfolios whose withdrawals can be funded indefinitely.

Bond yield to call assumes exercise on the selected call date and settlement on a coupon date; it is not a yield-to-worst calculation. Approximate YTM is labeled as approximate. Swap coupon BPV holds the annuity fixed and is distinct from repricing a curve shock. OIS interest uses one flat rate for each day and does not implement market calendars or observation shifts.

Trading streak probability is for the next specified trades all losing, not for any streak in a longer history. Negative risk contributions can occur in hedged portfolios. FX conversion quotes explicitly state direction. All prices, rates, vacancy assumptions and operating figures are supplied locally by the user.

## December 6 fourth batch: 450 calculators

Added 150 routes: 120 standalone calculations and 30 strategy-model calculations. There are 550 routes remaining toward the 1,000 target. Each strategy family exposes three independently calculated outputs: signed option value, spot delta and spot gamma. This is ten strategy families, not thirty distinct trading strategies.

| Area | Added | Capabilities |
| --- | ---: | --- |
| European strategy models | 30 | Bull call/bear put spreads, straddle, strangle, butterfly, condor, short iron condor, call/put ratio spreads and collar overlay; value, delta and gamma for each |
| Crypto and DeFi scenarios | 30 | Concentrated-liquidity balances and deposit capacity, lending utilization and kinked rates, health/headroom, liquidations, LP mint/redemption, vesting, staking and bridge fees |
| SaaS and unit economics | 30 | Recurring revenue, cohort retention/churn, customer acquisition, burn/runway, contribution, operating leverage and pricing decisions |
| Projects and financing | 30 | Project NPV and equivalent annual values, depreciation, tax shields, fundraising ownership and fund return multiples |
| Risk and insurance | 30 | Independent-default and Poisson scenarios, claim payouts, underwriting ratios, sampling precision, concentration and local P&L approximations |

Strategy model values are signed premiums per share: a negative value indicates a credit/liability. Delta and gamma are per share; position sizing is external. All legs share volatility, expiry and continuous rates. These are European values, with no early exercise, transaction costs or volatility smile. The collar overlay excludes the underlying share. Ratio spreads may have unbounded terminal losses. Positive strikes are required for every leg.

Concentrated-liquidity prices are token 1 per token 0 with consistent token-decimal units. Lower price must be below upper price. Balances clamp at the range edges; capacity-from-deposit calculators require a price strictly inside the range. These tools exclude tick rounding, fee accrual and live-chain reads. Borrowing curves use explicitly stated slope units. Vesting catches up from its start when the cliff is reached.

Project tax formulas assume losses or deductions can produce immediate tax benefits where stated. Depreciation conventions and final residual limits are explicit. Customer LTV assumes its first end-month payment is certain and churn follows payments. Probability models state independence assumptions; insurance examples use user-entered limits and do not interpret policies or legal coverage.

## December 6 fifth batch: 600 calculators

Added 150 calculators and paste controls for 50 sequence-based tools. The catalog now has 600 routes, with 400 remaining toward 1,000.

| Area | Added | Capabilities |
| --- | ---: | --- |
| Six-month return samples | 30 | Mean, median, variance, volatility, compounded performance, moments, downside/tail measures, drawdowns and streaks |
| Matched portfolio/benchmark samples | 10 | Regression beta/alpha, correlation, tracking error, information ratio, capture ratios and relative wealth |
| Six-date annual cash flows | 10 | NPV, conventional IRR, MIRR, payback, receipt durations and reinvested value |
| Option contract analysis | 20 | Intrinsic/time value, break-even, parity bounds, elasticity, position Greeks and hedge sizing |
| Fee, tax and margin scenarios | 20 | Supplied-rate brackets, credits/offsets, fee tiers/caps, account equity and financing cost |
| Household and loan planning | 20 | Budget ratios, reserve gaps, pension scenarios, flat-rate loans, origination and prepayment costs |
| Bond cash-flow mechanics | 20 | Floating coupon floors/caps, amortization, sinking funds, convertible parity and issuance costs |
| Forward-option model outputs | 20 | Black-76 and Bachelier value and Greeks, with positive or signed forwards as appropriate |

### Pasting a sequence

On a sequence calculator, enter exactly six values in the paste box in the order shown by the numeric fields. Commas, semicolons, spaces and newlines separate numbers. Use decimal points and omit percent signs and thousands separators. Press **Apply** to update the fields and calculation. Values are rounded to field precision. Invalid text, an incorrect count or an out-of-range value leaves the existing calculation unchanged and displays a reason. **Reset** restores the example and clears the paste box.

For paired tools, paste portfolio and benchmark returns into their separate boxes; observations must describe the same six months. Cash-flow tools accept year 0 through year 5, with year 0 occurring today and subsequent flows at year ends. Rate inputs stay separate from the pasted cash flows. Individual fields and sensitivity controls continue to work after a paste.

These are fixed six-observation examples, not an arbitrary-length data importer. Sample statistics are illustrative: six observations cannot support a reliable tail-risk estimate. VaR is the loss-positive linearly interpolated 20th return percentile (80% confidence); tail mean includes all observations at or below that threshold, including ties. Population-moment skewness/kurtosis and sample variance conventions are stated explicitly. Zero variance, absent gain/loss subsets, and other undefined ratios display an undefined result.

Conventional IRR requires one negative initial flow and nonnegative later flows, and a solution inside −90% to 500%. MIRR uses the same supplied rate for financing and reinvestment. Payback interpolates within the recovery year and is undefined when the initial investment is not recovered within five years. No irregular dates, XIRR, or multiple-root interpretation is implemented.

The forward-option calculators represent two models with separately useful outputs, not twenty unrelated models. Black-76 uses positive forward/strike and percentage lognormal volatility. Bachelier permits negative forward/strike and uses absolute normal volatility. Both hold forward fixed for theta and rho; theta is per calendar day, rho per rate percentage point, and no notional/annuity multiplier is applied.

## Sixth batch: 750 calculators

This increment adds 150 calculation routes, leaving 250 toward 1,000. Counts represent independently usable outputs; related outputs can share a model.

| Added routes | Capabilities |
| --- | --- |
| 20 yield-curve outputs | Zero rates, discounts, instantaneous forwards and annual par coupons for linear, quadratic, exponential, Nelson–Siegel and Svensson shapes. |
| 20 portfolio tools | Three-asset return/risk, diversification, minimum variance, equal-risk allocation metrics and risky/cash allocation scenarios. |
| 30 trade and working-capital tools | Invoice discounts, factoring, EOQ, safety stock, cash release and order economics. |
| 30 valuation tools | Dividend/residual-income valuation, reinvestment, dilution, buybacks, acquisition EPS and financial ratios. |
| 30 treasury tools | Cash forecasting, facilities, pooling, collateral capacity and interest-rate exposure. |
| 20 terminal/structured tools | Gap and range claims, log/power payoffs, terminal distributions, forward-start options and fixed-conversion quanto claims. |

Curve coefficients are supplied scenarios, not calibrated market quotes. Rates are continuously compounded; annual par coupons require whole-year maturity and annual payments without accrued stubs. Some coefficients can produce economically implausible curves even when the arithmetic is defined.

Three-asset inputs use annual returns/volatilities and a strictly positive-definite correlation matrix. Invalid or nearly singular matrices produce an undefined result. Relative nonnegative weights are normalized. Minimum-variance allocations are fully invested but unconstrained and can short assets; risk parity is long-only with equal contributions to risk. These tools report portfolio metrics; allocation weight tables, weight export and constraint editing remain pending.

Inventory models assume the displayed demand, lead-time and cost conventions; EOQ uses constant demand without shortages. Valuation and treasury tools use supplied tax, growth, balance and funding inputs. Liquidity/stable-funding ratios accept already eligible or weighted amounts; regulatory classification, caps and reporting rules are not implemented.

Terminal distribution and profit-probability outputs use the pricing measure, not real-world forecasts. Gap options constrain trigger/payment strikes as described to keep their stated payoff nonnegative. Quanto FX is domestic currency per foreign unit, with a fixed payout conversion and the stated correlation drift adjustment. Constant volatility/rates and European terminal payoffs apply. Unsupported domains show an undefined result and disable result-card export.



## Seventh batch: 850 calculators

Added 100 routes: thirty single-loss severity outputs for exponential, uniform, Pareto I, Lomax and lognormal models; twenty six-observation regression diagnostics; thirty lease-finance scenarios; and twenty execution-cost tools. 150 routes remain toward 1,000.

Severity tools use supplied parameters, not fitted forecasts. Pareto shapes exceed one for finite means. Layer payouts exclude frequency and discounting. Regression uses six matched observations and an intercept; conventional inference assumes independent homoscedastic normal errors. Paste responses and predictors separately. Interval critical values are supplied, and constant predictors are undefined.

Lease calculations use monthly cash flows and nominal annual rates divided by twelve. Accounting classification, tax eligibility and renewal options are not inferred. Execution analysis uses supplied fills, fees and midpoints; positive shortfall means cost. These are scenarios, not live routing or broker quotes.

## Eighth batch: 1,000 calculators

The final 150 additions reach the requested catalog target. Counts represent usable calculation routes; related outputs share models rather than representing 1,000 unrelated pricing engines.

| Added routes | Capabilities |
| --- | --- |
| 30 count-distribution outputs | Exact/cumulative probabilities, quantiles, excess/capped counts and conditional tail counts for binomial, Poisson, geometric, negative-binomial and hypergeometric families. |
| 40 scheduled debt outputs | Price, duration, convexity, signed DV01, principal life, interest/cash totals, yield and reinvestment for four payment schedules. |
| 20 attribution tools | Two-sector Brinson decomposition, currency effects, linked returns, timed flows and rebalance scenarios. |
| 30 insurance tools | Quota-share, surplus and excess treaties, commissions, supplied-factor reserving, credibility and compound-Poisson moments. |
| 30 operating-budget tools | Cost/sales variances, production budgets, relevant-cost decisions, bottlenecks, quality costs and learning curves. |

Count models take supplied parameters, not estimated default frequencies. Geometric and negative-binomial counts mean failures before success and start at zero. Hypergeometric sampling is without replacement. Conditional tail count means E[N | N > threshold], not expected shortfall at a confidence level. Impossible populations and zero-probability conditioning events are undefined.

Scheduled debt assumes coupon-date settlement, whole-year terms and regular payments. Rates are nominal at the selected frequency. No accrued interest, holidays, prepayment or default is included. Escalating coupons grow fractionally after the first payment; indexed debt uses a deterministic index without a deflation floor. DV01 is the signed price change for a one-basis-point yield increase. Yield inversion rejects prices outside the displayed bracket.

Brinson allocation, pure selection and interaction reconcile to arithmetic active return. The second sector weight complements the first. Currency attribution uses domestic-per-foreign FX. Modified Dietz requires positive weighted capital and supplied flow timing.

Insurance tools use supplied contract parameters and development factors, without fitting a loss triangle or interpreting wording. Reported claims, paid claims, case reserves and development beyond reported claims are distinct. Cost variances are unfavorable when positive; revenue/contribution variances are favorable when positive. Learning uses cumulative-average time. Catalog completion does not imply professional model certification or completion of the broader enhancement backlog.
