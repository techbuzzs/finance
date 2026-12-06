# Implemented calculator inventory

Generated from the executable catalog: **1000 calculators**, **0 remaining** toward 1,000. Regenerate with `npm run docs:catalog`. These are implemented definitions, not a proposed backlog.

## Equity & index options (35)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| European call price | /tools/european-call/ | 7.05714 |
| European put price | /tools/european-put/ | 8.93505 |
| American put price | /tools/american-put/ | 9.43469 |
| Call delta | /tools/option-delta/ | 0.49741 |
| Option vega | /tools/option-vega/ | 0.39497 / vol point |
| Call implied volatility | /tools/call-implied-volatility/ | 22.03848 % |
| Put implied volatility | /tools/put-implied-volatility/ | 29.67455 % |
| European option gamma | /tools/option-gamma/ | 0.01895 |
| European call theta | /tools/call-theta/ | -0.01394 / day |
| European put theta | /tools/put-theta/ | -0.00628 / day |
| European call rho | /tools/call-rho/ | 0.49458 |
| European put rho | /tools/put-rho/ | -0.45665 |
| European option vanna | /tools/option-vanna/ | -0.00095 |
| European option volga | /tools/option-volga/ | 0.00024 |
| Call risk-neutral exercise probability | /tools/call-risk-neutral-itm/ | 51.99389 % |
| Call intrinsic value | /tools/call-intrinsic-value/ | 10 |
| Put intrinsic value | /tools/put-intrinsic-value/ | 10 |
| Call premium over intrinsic | /tools/call-time-value/ | 5 |
| Put premium over intrinsic | /tools/put-time-value/ | 5 |
| Long call expiry break-even | /tools/long-call-break-even/ | 108 |
| Long put expiry break-even | /tools/long-put-break-even/ | 92 |
| Forward log moneyness | /tools/option-forward-moneyness/ | 0.09531 |
| European put-call parity residual | /tools/put-call-parity-residual/ | 0 |
| European call lower bound | /tools/european-call-lower-bound/ | 10 |
| European call upper bound | /tools/european-call-upper-bound/ | 100 |
| European put lower bound | /tools/european-put-lower-bound/ | 10 |
| European put upper bound | /tools/european-put-upper-bound/ | 100 |
| Option price elasticity | /tools/option-elasticity/ | 6 × |
| Option position delta hedge shares | /tools/option-delta-hedge-shares/ | -600 shares |
| Option dollar delta exposure | /tools/option-dollar-delta-exposure/ | 60,000 |
| Option position vega | /tools/option-position-vega/ | 400 / vol point |
| Option position daily theta | /tools/option-position-theta/ | -50 / day |
| Gamma hedge contract count | /tools/option-gamma-hedge-contracts/ | -25 contracts |
| Vega hedge contract count | /tools/option-vega-hedge-contracts/ | -20 contracts |
| Gamma-based hedge adjustment | /tools/option-gamma-rebalance-shares/ | -100 shares |

## Exotic & structured options (65)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Cash-or-nothing call | /tools/cash-digital-call/ | 0.40652 |
| Cash-or-nothing put | /tools/cash-digital-put/ | 0.55427 |
| Asset-or-nothing call | /tools/asset-digital-call/ | 49.74142 |
| Geometric Asian call | /tools/geometric-asian-call/ | 2.95518 |
| Arithmetic Asian call | /tools/arithmetic-asian-call/ | 3.31219 |
| Long call expiry P&L | /tools/long-call-expiry/ | 2 |
| Long put expiry P&L | /tools/long-put-expiry/ | -8 |
| Covered call expiry P&L | /tools/covered-call-expiry/ | 8 |
| Protective put expiry P&L | /tools/protective-put-expiry/ | 2 |
| Bull call spread expiry P&L | /tools/bull-call-spread-expiry/ | 6 |
| Bear put spread expiry P&L | /tools/bear-put-spread-expiry/ | -4 |
| Long straddle expiry P&L | /tools/long-straddle-expiry/ | -4 |
| Long strangle expiry P&L | /tools/long-strangle-expiry/ | 1 |
| Call butterfly expiry P&L | /tools/call-butterfly-expiry/ | -3 |
| Iron condor expiry P&L | /tools/iron-condor-expiry/ | -1 |
| Bull call spread model value | /tools/model-bull-call-spread-pv/ | 9.93513 |
| Bull call spread delta | /tools/model-bull-call-spread-delta/ | 0.36363 delta |
| Bull call spread gamma | /tools/model-bull-call-spread-gamma/ | -0.0046 gamma |
| Bear put spread model value | /tools/model-bear-put-spread-pv/ | 9.08946 |
| Bear put spread delta | /tools/model-bear-put-spread-delta/ | -0.36363 delta |
| Bear put spread gamma | /tools/model-bear-put-spread-gamma/ | 0.0046 gamma |
| Long straddle model value | /tools/model-long-straddle-pv/ | 15.55706 |
| Long straddle delta | /tools/model-long-straddle-delta/ | 0.1935 delta |
| Long straddle gamma | /tools/model-long-straddle-gamma/ | 0.0379 gamma |
| Long strangle model value | /tools/model-long-strangle-pv/ | 7.90307 |
| Long strangle delta | /tools/model-long-strangle-delta/ | 0.18795 delta |
| Long strangle gamma | /tools/model-long-strangle-gamma/ | 0.03352 gamma |
| Call butterfly model value | /tools/model-call-butterfly-pv/ | 1.85831 |
| Call butterfly delta | /tools/model-call-butterfly-delta/ | -0.00555 delta |
| Call butterfly gamma | /tools/model-call-butterfly-gamma/ | -0.00438 gamma |
| Call condor model value | /tools/model-call-condor-pv/ | 5.16361 |
| Call condor delta | /tools/model-call-condor-delta/ | -0.02318 delta |
| Call condor gamma | /tools/model-call-condor-gamma/ | -0.01011 gamma |
| Short iron condor model value | /tools/model-short-iron-condor-pv/ | -4.34869 |
| Short iron condor delta | /tools/model-short-iron-condor-delta/ | -0.02318 delta |
| Short iron condor gamma | /tools/model-short-iron-condor-gamma/ | -0.01011 gamma |
| One-by-two call ratio spread model value | /tools/model-call-ratio-spread-pv/ | 4.74655 |
| One-by-two call ratio spread delta | /tools/model-call-ratio-spread-delta/ | -0.03863 delta |
| One-by-two call ratio spread gamma | /tools/model-call-ratio-spread-gamma/ | -0.02365 gamma |
| One-by-two put ratio spread model value | /tools/model-put-ratio-spread-pv/ | 6.37497 |
| One-by-two put ratio spread delta | /tools/model-put-ratio-spread-delta/ | -0.14932 delta |
| One-by-two put ratio spread gamma | /tools/model-put-ratio-spread-gamma/ | -0.00986 gamma |
| Collar option overlay model value | /tools/model-collar-overlay-pv/ | -2.47409 |
| Collar option overlay delta | /tools/model-collar-overlay-delta/ | -0.61657 delta |
| Collar option overlay gamma | /tools/model-collar-overlay-gamma/ | -0.0046 gamma |
| European gap call value | /tools/terminal-gap-call/ | 8.37381 |
| European gap put value | /tools/terminal-gap-put/ | 5.3973 |
| Asset-or-nothing digital put value | /tools/terminal-asset-digital-put/ | 39.33476 |
| Cash range digital value | /tools/terminal-cash-range/ | 0.36443 |
| Asset range digital value | /tools/terminal-asset-range/ | 36.36301 |
| Log-contract present value | /tools/terminal-log-contract/ | 0.00951 |
| Squared-log contract value | /tools/terminal-squared-log-contract/ | 0.03814 |
| Power terminal payoff value | /tools/terminal-power-payoff/ | 10,512.71096 |
| Conditional terminal spot above strike | /tools/terminal-conditional-spot-above/ | 118.65618 |
| Conditional terminal spot below strike | /tools/terminal-conditional-spot-below/ | 86.13798 |
| Long-call terminal profit probability | /tools/terminal-call-profit-probability/ | 33.48533 % |
| Long-put terminal profit probability | /tools/terminal-put-profit-probability/ | 28.20364 % |
| Risk-neutral terminal price density | /tools/terminal-lognormal-density/ | 0.01992 per price unit |
| Risk-neutral terminal spot median | /tools/terminal-lognormal-median/ | 101.00502 |
| Risk-neutral terminal spot mode | /tools/terminal-lognormal-mode/ | 97.04455 |
| Risk-neutral terminal spot deviation | /tools/terminal-lognormal-standard-deviation/ | 20.81691 |
| Proportional forward-start call value | /tools/forward-start-call-value/ | 6.24487 |
| Proportional forward-start put value | /tools/forward-start-put-value/ | 4.78554 |
| Fixed-conversion quanto terminal asset value | /tools/quanto-fixed-conversion-forward/ | 115.75684 |
| Fixed-conversion quanto call value | /tools/quanto-fixed-conversion-call/ | 9.9836 |

## Portfolio risk (254)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Normal value at risk | /tools/normal-var/ | 32,900 |
| Normal expected shortfall | /tools/normal-expected-shortfall/ | 41,256.79237 |
| Kelly fraction | /tools/kelly-fraction/ | 10 % |
| Sharpe ratio | /tools/sharpe-ratio/ | 0.5 |
| Drawdown recovery | /tools/drawdown-recovery/ | 53.84615 % |
| Two-asset portfolio volatility | /tools/two-asset-volatility/ | 13.74045 % |
| Information ratio | /tools/information-ratio/ | 0.6 |
| Sortino ratio | /tools/sortino-ratio/ | 1 |
| Calmar ratio | /tools/calmar-ratio/ | 0.75 |
| Two-asset portfolio beta | /tools/portfolio-beta/ | 0.96 |
| Two-asset expected return | /tools/portfolio-expected-return/ | 7.6 % |
| Two-asset minimum-variance weight | /tools/minimum-variance-weight/ | 10.52632 % |
| Two-asset risk parity weight | /tools/risk-parity-weight/ | 33.33333 % |
| Treynor ratio | /tools/treynor-ratio/ | 0.07273 |
| Jensen alpha | /tools/jensen-alpha/ | 1.4 % |
| Active return | /tools/active-return/ | 2 percentage points |
| Volatility horizon scaling | /tools/volatility-time-scaling/ | 3.9841 % |
| Stop-based position size | /tools/position-risk-budget/ | 200 units |
| Peak-to-current drawdown | /tools/drawdown-percentage/ | 20 % |
| Trade expectancy | /tools/trade-expectancy/ | 80 |
| Break-even win probability | /tools/break-even-win-probability/ | 33.33333 % |
| Trading profit factor | /tools/profit-factor/ | 2 × |
| Trading payoff ratio | /tools/payoff-ratio/ | 2 × |
| Risk-reward target price | /tools/risk-reward-target/ | 115 |
| Consecutive-loss drawdown | /tools/consecutive-loss-drawdown/ | 18.29272 % |
| Specified loss-streak probability | /tools/loss-streak-probability/ | 6.4 % |
| Annualized tracking error | /tools/annualized-tracking-error/ | 3.4641 % |
| Beta from covariance | /tools/beta-from-covariance/ | 0.6 |
| Correlation from covariance | /tools/correlation-from-covariance/ | 0.6 |
| Two-asset active share | /tools/active-share-two-assets/ | 20 % |
| Two-asset one-way turnover | /tools/portfolio-turnover-two-assets/ | 15 % |
| Two-asset return covariance | /tools/two-asset-covariance/ | 0.012 |
| Two-asset diversification ratio | /tools/diversification-ratio/ | 1.41421 |
| Asset 1 percentage risk contribution | /tools/two-asset-risk-contribution/ | 80 % |
| Independent at-least-one default probability | /tools/probability-at-least-one-default/ | 18.29272 % |
| Independent all-default probability | /tools/probability-all-default/ | 0.8 % |
| Expected default count | /tools/binomial-expected-default-count/ | 2 defaults |
| Independent default-count deviation | /tools/binomial-default-count-deviation/ | 4 defaults |
| Poisson no-event probability | /tools/poisson-no-event-probability/ | 13.53353 % |
| Poisson one-event probability | /tools/poisson-exactly-one-event/ | 27.06706 % |
| Expected single-event insurance claim | /tools/expected-insurance-claim/ | 2,000 |
| Insurance payout after deductible | /tools/insurance-deductible-payout/ | 15,000 |
| Insurance coinsurance payout | /tools/insurance-coinsurance-payout/ | 14,400 |
| Insurance loss ratio | /tools/insurance-loss-ratio/ | 60 % |
| Insurance expense ratio | /tools/insurance-expense-ratio/ | 25 % |
| Insurance combined ratio | /tools/insurance-combined-ratio/ | 85 % |
| Insurance pure premium | /tools/insurance-pure-premium/ | 50 |
| Loaded insurance premium | /tools/insurance-loaded-premium/ | 150 |
| Two-scenario expected P&L | /tools/risk-two-scenario-expected-pnl/ | 100 |
| Two-scenario P&L deviation | /tools/risk-two-scenario-pnl-deviation/ | 519.61524 |
| Standard error of an independent mean | /tools/risk-standard-error-mean/ | 2 |
| Mean confidence interval half-width | /tools/risk-mean-confidence-half-width/ | 3.92 |
| Sample size for mean precision | /tools/risk-sample-size-for-precision/ | 385 observations |
| Coefficient of variation | /tools/risk-coefficient-of-variation/ | 20 % |
| Standardized observation z score | /tools/risk-z-score/ | 1.5 |
| Cantelli upper-tail bound | /tools/risk-cantelli-loss-bound/ | 20 % |
| Chebyshev two-sided tail bound | /tools/risk-chebyshev-tail-bound/ | 25 % |
| Two-asset concentration index | /tools/risk-concentration-herfindahl-two/ | 0.58 |
| Two-asset effective holdings | /tools/risk-effective-holdings-two/ | 2 holdings |
| Two-period compounded return | /tools/risk-geometric-two-period-return/ | 8 % |
| Volatility drag approximation | /tools/risk-volatility-drag-approximation/ | 2 percentage points |
| Approximate expected log growth | /tools/risk-approximate-log-growth/ | 8 % |
| Leveraged return after funding | /tools/risk-leveraged-return-after-funding/ | 16 % |
| Delta-gamma spot P&L approximation | /tools/risk-delta-gamma-pnl/ | 210 |
| Arithmetic mean return | /tools/series-mean/ | 0.83333 % |
| Median return | /tools/series-median/ | 1.5 % |
| Sample return volatility | /tools/series-sample-volatility/ | 3.3116 % |
| Sample return variance | /tools/series-sample-variance/ | 10.96667 percentage points² |
| Annualized sample volatility | /tools/series-annualized-volatility/ | 11.4717 % |
| Geometric monthly return | /tools/series-geometric-mean/ | 0.78771 % |
| Six-month total return | /tools/series-total-return/ | 4.8203 % |
| Annualized compounded return | /tools/series-annualized-return/ | 9.87294 % |
| Best monthly return | /tools/series-best-month/ | 5 % |
| Worst monthly return | /tools/series-worst-month/ | -4 % |
| Monthly return range | /tools/series-range/ | 9 percentage points |
| Mean absolute return deviation | /tools/series-mean-absolute-deviation/ | 2.55556 percentage points |
| Return root mean square | /tools/series-root-mean-square/ | 3.13581 % |
| Return moment skewness | /tools/series-moment-skewness/ | -0.31102 |
| Return excess kurtosis | /tools/series-excess-kurtosis/ | -1.13319 |
| Zero-target downside deviation | /tools/series-downside-deviation/ | 1.82574 % |
| Zero-target upside deviation | /tools/series-upside-deviation/ | 2.54951 % |
| Positive month frequency | /tools/series-positive-month-rate/ | 66.66667 % |
| Average positive monthly return | /tools/series-average-positive-month/ | 2.75 % |
| Average negative monthly return | /tools/series-average-negative-month/ | -3 % |
| Conditional gain-loss ratio | /tools/series-conditional-gain-loss-ratio/ | 0.91667 |
| Sum-of-returns gain-loss ratio | /tools/series-return-gain-loss-sum-ratio/ | 1.83333 |
| Six-observation historical VaR 80% | /tools/series-historical-var-80/ | 2 % |
| Six-observation tail mean 80% | /tools/series-historical-tail-mean-80/ | 3 % |
| Six-month maximum drawdown | /tools/series-maximum-drawdown/ | 4 % |
| Six-month ulcer index | /tools/series-ulcer-index/ | 2.2529 % |
| Six-month sample Calmar ratio | /tools/series-calmar-ratio/ | 2.46824 |
| Longest positive-month streak | /tools/series-longest-winning-streak/ | 2 months |
| Longest negative-month streak | /tools/series-longest-losing-streak/ | 1 months |
| Lag-one return correlation | /tools/series-lag-one-correlation/ | -0.70538 |
| Sample benchmark beta | /tools/paired-beta/ | 1.76923 |
| Sample monthly regression alpha | /tools/paired-alpha/ | -0.34615 % |
| Matched-return correlation | /tools/paired-correlation/ | 0.99473 |
| Benchmark regression R-squared | /tools/paired-r-squared/ | 98.94786 % |
| Matched-return sample covariance | /tools/paired-covariance/ | 6.13333 percentage points² |
| Observed monthly tracking error | /tools/paired-tracking-error/ | 1.47196 % |
| Observed monthly information ratio | /tools/paired-information-ratio/ | 0.11323 |
| Arithmetic upside capture | /tools/paired-upside-capture/ | 157.14286 % |
| Arithmetic downside capture | /tools/paired-downside-capture/ | 200 % |
| Benchmark-relative compounded return | /tools/paired-relative-wealth-return/ | 0.81008 % |
| Three-asset expected return | /tools/three-asset-return/ | 7.1 % |
| Three-asset portfolio volatility | /tools/three-asset-volatility/ | 9.89002 % |
| Three-asset diversification ratio | /tools/three-asset-diversification/ | 1.59251 |
| Three-asset concentration index | /tools/three-asset-concentration/ | 0.345 |
| Three-asset allocation entropy | /tools/three-asset-entropy/ | 1.08053 nats |
| Three-asset risk-contribution dispersion | /tools/three-asset-risk-dispersion/ | 59.04153 percentage points |
| Three-asset weighted average correlation | /tools/three-asset-weighted-correlation/ | 0 |
| Unconstrained three-asset minimum volatility | /tools/three-asset-minimum-variance-volatility/ | 7.68221 % |
| Minimum-variance expected return | /tools/three-asset-minimum-variance-return/ | 5.40984 % |
| Minimum-variance portfolio Sharpe | /tools/three-asset-minimum-variance-sharpe/ | 0.44386 |
| Three-asset risk-parity volatility | /tools/three-asset-risk-parity-volatility/ | 7.99408 % |
| Three-asset risk-parity expected return | /tools/three-asset-risk-parity-return/ | 6 % |
| Three-asset correlation determinant | /tools/three-correlation-determinant/ | 1 |
| Correlation implied by portfolio risk | /tools/implied-two-asset-correlation/ | 0.19 |
| Risky asset weight for target volatility | /tools/target-volatility-risky-weight/ | 50 % |
| Risky asset weight for target return | /tools/target-return-risky-weight/ | 50 % |
| Leverage for target net return | /tools/target-return-leverage-with-funding/ | 2 × |
| Quadratic utility certainty equivalent | /tools/quadratic-certainty-equivalent/ | 4 % |
| Merton risky allocation approximation | /tools/merton-risky-allocation/ | 50 % |
| Three-asset portfolio Sharpe | /tools/three-asset-sharpe/ | 0.51567 |
| Exponential loss quantile | /tools/severity-exponential-quantile/ | 2,995.73227 |
| Exponential threshold exceedance probability | /tools/severity-exponential-exceedance/ | 36.78794 % |
| Exponential expected deductible excess | /tools/severity-exponential-stop-loss/ | 367.87944 |
| Exponential limited expected loss | /tools/severity-exponential-limited-mean/ | 632.12056 |
| Exponential tail conditional mean | /tools/severity-exponential-tail-mean/ | 3,995.73227 |
| Exponential expected insured layer payout | /tools/severity-exponential-layer/ | 232.54416 |
| Uniform loss quantile | /tools/severity-uniform-quantile/ | 1,900 |
| Uniform threshold exceedance probability | /tools/severity-uniform-exceedance/ | 50 % |
| Uniform expected deductible excess | /tools/severity-uniform-stop-loss/ | 250 |
| Uniform limited expected loss | /tools/severity-uniform-limited-mean/ | 750 |
| Uniform tail conditional mean | /tools/severity-uniform-tail-mean/ | 1,950 |
| Uniform expected insured layer payout | /tools/severity-uniform-layer/ | 250 |
| Pareto I loss quantile | /tools/severity-pareto-quantile/ | 1,357.20881 |
| Pareto I threshold exceedance probability | /tools/severity-pareto-exceedance/ | 12.5 % |
| Pareto I expected deductible excess | /tools/severity-pareto-stop-loss/ | 62.5 |
| Pareto I limited expected loss | /tools/severity-pareto-limited-mean/ | 687.5 |
| Pareto I tail conditional mean | /tools/severity-pareto-tail-mean/ | 2,035.81321 |
| Pareto I expected insured layer payout | /tools/severity-pareto-layer/ | 46.875 |
| Lomax loss quantile | /tools/severity-lomax-quantile/ | 1,714.41762 |
| Lomax threshold exceedance probability | /tools/severity-lomax-exceedance/ | 12.5 % |
| Lomax expected deductible excess | /tools/severity-lomax-stop-loss/ | 125 |
| Lomax limited expected loss | /tools/severity-lomax-limited-mean/ | 375 |
| Lomax tail conditional mean | /tools/severity-lomax-tail-mean/ | 3,071.62642 |
| Lomax expected insured layer payout | /tools/severity-lomax-layer/ | 69.44444 |
| Lognormal severity loss quantile | /tools/severity-lognormal-quantile/ | 2,276.01644 |
| Lognormal severity threshold exceedance probability | /tools/severity-lognormal-exceedance/ | 50 % |
| Lognormal severity expected deductible excess | /tools/severity-lognormal-stop-loss/ | 283.52963 |
| Lognormal severity limited expected loss | /tools/severity-lognormal-limited-mean/ | 849.61883 |
| Lognormal severity tail conditional mean | /tools/severity-lognormal-tail-mean/ | 2,858.59318 |
| Lognormal severity expected insured layer payout | /tools/severity-lognormal-layer/ | 236.46147 |
| Residual sum of squares | /tools/regression-sse/ | 0.53333 |
| Regression residual standard deviation | /tools/regression-residual-deviation/ | 0.36515 |
| Slope standard error | /tools/regression-slope-standard-error/ | 0.08729 |
| Intercept standard error | /tools/regression-intercept-standard-error/ | 0.15533 |
| Zero-slope t statistic | /tools/regression-slope-t/ | 18.3303 |
| Zero-intercept t statistic | /tools/regression-intercept-t/ | 3.43358 |
| Adjusted regression R-squared | /tools/regression-adjusted-r-squared/ | 98.52941 % |
| Single-predictor regression F statistic | /tools/regression-f-statistic/ | 336 |
| Fitted response at new predictor | /tools/regression-predicted-response/ | 2.93333 |
| Mean response standard error | /tools/regression-mean-response-error/ | 0.17275 |
| Individual prediction standard error | /tools/regression-prediction-error/ | 0.40395 |
| Regression observation leverage | /tools/regression-observation-leverage/ | 0.29524 |
| Regression Cook distance | /tools/regression-cooks-distance/ | 0.15851 |
| Durbin–Watson residual statistic | /tools/regression-durbin-watson/ | 1.425 |
| Residual lag-one sum ratio | /tools/regression-residual-autocorrelation/ | 0.16667 |
| Regression mean absolute error | /tools/regression-mean-absolute-error/ | 0.26667 |
| Regression root mean square error | /tools/regression-root-mean-square-error/ | 0.29814 |
| Slope interval half-width | /tools/regression-slope-interval-width/ | 0.24231 |
| Intercept interval half-width | /tools/regression-intercept-interval-width/ | 0.43119 |
| Individual prediction interval half-width | /tools/regression-prediction-interval-width/ | 1.12136 |
| Binomial event count exact-count probability | /tools/count-binomial-exact/ | 19.01199 % |
| Binomial event count cumulative count probability | /tools/count-binomial-cumulative/ | 86.70467 % |
| Binomial event count count quantile | /tools/count-binomial-quantile/ | 4 events |
| Binomial event count expected excess count | /tools/count-binomial-excess/ | 0.19025 events |
| Binomial event count expected capped count | /tools/count-binomial-capped/ | 1.80975 events |
| Binomial event count conditional tail count | /tools/count-binomial-conditional/ | 4.43096 events |
| Poisson event count exact-count probability | /tools/count-poisson-exact/ | 22.40418 % |
| Poisson event count cumulative count probability | /tools/count-poisson-cumulative/ | 64.72319 % |
| Poisson event count count quantile | /tools/count-poisson-quantile/ | 6 events |
| Poisson event count expected excess count | /tools/count-poisson-excess/ | 0.67213 events |
| Poisson event count expected capped count | /tools/count-poisson-capped/ | 2.32787 events |
| Poisson event count conditional tail count | /tools/count-poisson-conditional/ | 4.90529 events |
| Geometric failure count exact-count probability | /tools/count-geometric-exact/ | 8.64 % |
| Geometric failure count cumulative count probability | /tools/count-geometric-cumulative/ | 87.04 % |
| Geometric failure count count quantile | /tools/count-geometric-quantile/ | 5 events |
| Geometric failure count expected excess count | /tools/count-geometric-excess/ | 0.324 events |
| Geometric failure count expected capped count | /tools/count-geometric-capped/ | 1.176 events |
| Geometric failure count conditional tail count | /tools/count-geometric-conditional/ | 5.5 events |
| Negative-binomial failure count exact-count probability | /tools/count-negative-binomial-exact/ | 13.824 % |
| Negative-binomial failure count cumulative count probability | /tools/count-negative-binomial-cumulative/ | 45.568 % |
| Negative-binomial failure count count quantile | /tools/count-negative-binomial-quantile/ | 11 events |
| Negative-binomial failure count expected excess count | /tools/count-negative-binomial-excess/ | 2.06064 events |
| Negative-binomial failure count expected capped count | /tools/count-negative-binomial-capped/ | 2.43936 events |
| Negative-binomial failure count conditional tail count | /tools/count-negative-binomial-conditional/ | 6.78571 events |
| Hypergeometric event count exact-count probability | /tools/count-hypergeometric-exact/ | 21.77927 % |
| Hypergeometric event count cumulative count probability | /tools/count-hypergeometric-cumulative/ | 90.34011 % |
| Hypergeometric event count count quantile | /tools/count-hypergeometric-quantile/ | 4 events |
| Hypergeometric event count expected excess count | /tools/count-hypergeometric-excess/ | 0.11684 events |
| Hypergeometric event count expected capped count | /tools/count-hypergeometric-capped/ | 1.88316 events |
| Hypergeometric event count conditional tail count | /tools/count-hypergeometric-conditional/ | 4.20952 events |
| Two-sector Brinson–Fachler allocation | /tools/attribution-brinson-allocation/ | 0.6 percentage points |
| Two-sector pure selection effect | /tools/attribution-brinson-selection/ | 1.5 percentage points |
| Two-sector attribution interaction | /tools/attribution-brinson-interaction/ | 0.1 percentage points |
| Two-sector selection plus interaction | /tools/attribution-brinson-combined-selection/ | 1.6 percentage points |
| Two-sector reconciled active return | /tools/attribution-brinson-active/ | 2.2 percentage points |
| Two-sector geometric relative return | /tools/attribution-brinson-geometric/ | 2.05607 % |
| Foreign investment domestic total return | /tools/attribution-currency-total/ | 15.5 % |
| Currency attribution local contribution | /tools/attribution-currency-local/ | 4 percentage points |
| Currency attribution pure FX contribution | /tools/attribution-currency-fx/ | 2 percentage points |
| Currency attribution interaction contribution | /tools/attribution-currency-cross/ | 0.2 percentage points |
| One-flow Modified Dietz return | /tools/attribution-modified-dietz/ | 4.7619 % |
| Two-period linked active return | /tools/attribution-linked-two-period/ | 0.82 percentage points |
| Two-period compounded fee drag | /tools/attribution-fee-link-drag/ | 2.29845 percentage points |
| Portfolio cash-flow-adjusted currency gain | /tools/attribution-net-flow-adjusted-gain/ | 10,000 |
| Fresh cash needed to reach target holding | /tools/attribution-rebalance-fresh-cash/ | 14,285.71429 |
| Sale withdrawal needed for target holding | /tools/attribution-rebalance-withdrawal/ | 14,285.71429 |
| Holding weight after unequal asset returns | /tools/attribution-weight-after-return/ | 62.26415 % |
| Three-sector one-way rebalance turnover | /tools/attribution-three-sector-turnover/ | 20 % |
| Realized-gain rebalance tax drag | /tools/attribution-rebalance-tax-drag/ | 1 percentage points |
| Timed external flow weighted capital | /tools/attribution-cash-flow-weight/ | 1,06,250 |
| Quota-share ceded loss | /tools/insurance-quota-ceded-loss/ | 40,000 |
| Quota-share net retained premium | /tools/insurance-quota-net-premium/ | 1,40,000 |
| Quota-share retained underwriting result | /tools/insurance-quota-net-result/ | 38,000 |
| Surplus treaty ceded share | /tools/insurance-surplus-ceded-share/ | 60 % |
| Surplus treaty ceded loss | /tools/insurance-surplus-ceded-loss/ | 3,00,000 |
| Occurrence excess-of-loss recovery | /tools/insurance-excess-layer-recovery/ | 2,50,000 |
| Occurrence retained loss after excess cover | /tools/insurance-excess-retained-loss/ | 2,50,000 |
| Aggregate stop-loss recovery | /tools/insurance-aggregate-stop-loss/ | 3,00,000 |
| Layer recovery after aggregate deductible | /tools/insurance-aggregate-deductible-layer/ | 2,50,000 |
| Pro-rata amount reinstatement premium | /tools/insurance-reinstatement-premium/ | 12,500 |
| Reinsurance rate on line | /tools/insurance-reinsurance-rate-on-line/ | 5 % |
| Reinsurance simple premium payback years | /tools/insurance-reinsurance-payback/ | 20 years |
| Historical reinsurance burning cost | /tools/insurance-reinsurance-burn-cost/ | 11 % |
| Treaty profit commission | /tools/insurance-profit-commission/ | 12,000 |
| Sliding commission from loss ratio | /tools/insurance-sliding-commission/ | 20 % |
| Supplied-factor chain-ladder ultimate | /tools/insurance-chain-ladder-ultimate/ | 9,00,000 |
| Chain-ladder total unpaid claims | /tools/insurance-chain-ladder-unpaid/ | 5,00,000 |
| Case outstanding claims | /tools/insurance-case-outstanding/ | 2,00,000 |
| Development beyond reported claims | /tools/insurance-reported-ibnr/ | 3,00,000 |
| Bornhuetter–Ferguson unreported claims | /tools/insurance-bf-unreported/ | 2,16,666.66667 |
| Bornhuetter–Ferguson ultimate claims | /tools/insurance-bf-ultimate/ | 8,16,666.66667 |
| Expected-loss method unpaid claims | /tools/insurance-expected-loss-unpaid/ | 2,50,000 |
| Development completion percentage | /tools/insurance-development-completion/ | 66.66667 % |
| Two-cohort volume-weighted link ratio | /tools/insurance-volume-link-ratio/ | 1.43333 |
| Three-year unpaid reserve present value | /tools/insurance-reserve-discount/ | 2,10,992.33344 |
| Three-year reserve payment duration | /tools/insurance-reserve-duration/ | 1.75333 years |
| Limited-fluctuation credibility weight | /tools/insurance-credibility-weight/ | 63.24555 % |
| Credibility-blended claim cost | /tools/insurance-credibility-premium/ | 112 |
| Compound-Poisson aggregate loss variance | /tools/insurance-compound-poisson-variance/ | 5,00,00,000 currency² |
| Compound-Poisson aggregate loss variation | /tools/insurance-compound-poisson-cv/ | 70.71068 % |

## Fixed income (100)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Coupon bond price | /tools/coupon-bond-price/ | 1,043.29477 |
| Zero-coupon bond price | /tools/zero-bond-price/ | 783.52617 |
| Macaulay duration | /tools/bond-macaulay-duration/ | 4.47775 years |
| Bond DV01 | /tools/bond-dv01/ | 0.44479 |
| Bond convexity | /tools/bond-convexity/ | 23.44409 years² |
| Bond current yield | /tools/bond-current-yield/ | 6.31579 % |
| Bond accrued interest | /tools/bond-accrued-interest/ | 9.86301 |
| Bond dirty price | /tools/bond-dirty-price/ | 992 |
| Modified duration conversion | /tools/bond-modified-duration/ | 4.19512 years |
| Duration and convexity shock | /tools/duration-convexity-shock/ | -4.84 % |
| Bond yield to maturity | /tools/bond-yield-to-maturity/ | 5.69797 % |
| Zero-coupon annual yield | /tools/zero-bond-yield/ | 25 % |
| Bill bank-discount yield | /tools/treasury-bill-discount-yield/ | 5 % |
| Bill simple investment yield | /tools/treasury-bill-investment-yield/ | 5.13361 % |
| Bond holding-period return | /tools/bond-holding-period-return/ | 7.21649 % |
| Breakeven inflation approximation | /tools/bond-breakeven-inflation/ | 2.5 % |
| DV01 hedge units | /tools/bond-hedge-dv01/ | 62.5 units |
| Effective duration | /tools/bond-effective-duration/ | 5 years |
| Effective convexity | /tools/bond-effective-convexity/ | 100 |
| Fisher nominal yield | /tools/fisher-nominal-yield/ | 5.06 % |
| Bond clean price | /tools/bond-clean-price/ | 100 |
| Periodic bond coupon | /tools/bond-coupon-payment/ | 30 |
| Bond cash settlement amount | /tools/bond-cash-settlement/ | 1,02,000 |
| Bond redemption capital gain | /tools/bond-capital-gain-to-par/ | 30 |
| Approximate bond yield | /tools/bond-approximate-ytm/ | 6.15385 % |
| Bond yield to call | /tools/bond-yield-to-call/ | 5.88235 % |
| Bond yield spread | /tools/bond-spread-to-benchmark/ | 200 bps |
| Two-bond portfolio duration | /tools/bond-portfolio-duration/ | 5.6 years |
| Bond dollar duration | /tools/bond-dollar-duration/ | 5,00,000 |
| Duration-target allocation | /tools/bond-target-duration-weight/ | 50 % |
| Zero-coupon Macaulay duration | /tools/zero-bond-macaulay-duration/ | 5 years |
| Zero-coupon convexity | /tools/zero-bond-convexity/ | 26.1749 |
| Level perpetuity value | /tools/perpetuity-bond-price/ | 1,000 |
| Perpetuity Macaulay duration | /tools/perpetuity-macaulay-duration/ | 21 years |
| Realized compound bond yield | /tools/bond-realized-compound-yield/ | 10 % |
| Bill discount to investment yield | /tools/discount-to-bond-equivalent-yield/ | 5.19943 % |
| Inflation-indexed principal | /tools/bond-inflation-adjusted-principal/ | 1,200 |
| Reinvested coupon future value | /tools/bond-coupon-reinvestment-value/ | 276.28156 |
| Repo financing interest | /tools/bond-repo-interest/ | 4,166.66667 |
| Collateral cash after haircut | /tools/bond-haircut-cash/ | 9,50,000 |
| Coupon rate from payment amount | /tools/bond-coupon-frequency-conversion/ | 6 % |
| Bond discount to face percentage | /tools/bond-flat-price-discount-percent/ | 5 % |
| Coupon reinvestment income gap | /tools/bond-reinvestment-income-gap/ | -200 |
| Floating-rate note coupon cash | /tools/bond-floating-coupon/ | 1,250 |
| Floored floating coupon cash | /tools/bond-floored-floating-coupon/ | 0 |
| Capped floating coupon cash | /tools/bond-capped-floating-coupon/ | 1,250 |
| Collared floating coupon cash | /tools/bond-collared-floating-coupon/ | 1,250 |
| Two-stage coupon income | /tools/bond-step-up-coupon-income/ | 260 |
| Equal-principal bond installment | /tools/bond-amortizing-next-principal/ | 5,000 |
| Equal-principal remaining face | /tools/bond-amortizing-remaining-face/ | 75,000 |
| Amortizing bond interest coupon | /tools/bond-amortizing-interest-payment/ | 2,250 |
| Scheduled sinking-fund redemption | /tools/bond-sinking-fund-principal/ | 1,00,000 |
| Convertible bond conversion value | /tools/bond-conversion-value/ | 900 |
| Convertible conversion premium | /tools/bond-conversion-premium/ | 10 % |
| Convertible parity stock price | /tools/bond-parity-stock-price/ | 50 |
| Convertible conversion ratio | /tools/bond-conversion-ratio/ | 20 shares |
| Bond issue net proceeds | /tools/bond-issue-proceeds-net/ | 9,60,200 |
| Bond tender premium cash | /tools/bond-tender-premium-cash/ | 3,000 |
| Bond dollar convexity | /tools/bond-dollar-convexity/ | 30,00,000 |
| Convexity-only price correction | /tools/bond-convexity-only-pnl/ | 150 |
| Equal-principal bond schedule price | /tools/schedule-equal-principal-price/ | 1,024.95872 |
| Equal-principal bond cash-flow Macaulay duration | /tools/schedule-equal-principal-macaulay/ | 2.5429 years |
| Equal-principal bond cash-flow modified duration | /tools/schedule-equal-principal-modified/ | 2.48088 years |
| Equal-principal bond cash-flow convexity | /tools/schedule-equal-principal-convexity/ | 9.299 years² |
| Equal-principal bond schedule signed DV01 | /tools/schedule-equal-principal-dv01/ | -0.25423 |
| Equal-principal bond weighted principal life | /tools/schedule-equal-principal-wal/ | 2.75 years |
| Equal-principal bond total scheduled interest | /tools/schedule-equal-principal-interest/ | 165 |
| Equal-principal bond total scheduled cash | /tools/schedule-equal-principal-cash/ | 1,165 |
| Equal-principal bond schedule nominal yield | /tools/schedule-equal-principal-yield/ | 5.19573 % |
| Equal-principal bond terminal cash with reinvestment | /tools/schedule-equal-principal-reinvestment/ | 1,281.00558 |
| Level-payment debt schedule price | /tools/schedule-level-payment-price/ | 1,026.00889 |
| Level-payment debt cash-flow Macaulay duration | /tools/schedule-level-payment-macaulay/ | 2.64825 years |
| Level-payment debt cash-flow modified duration | /tools/schedule-level-payment-modified/ | 2.58366 years |
| Level-payment debt cash-flow convexity | /tools/schedule-level-payment-convexity/ | 9.89269 years² |
| Level-payment debt schedule signed DV01 | /tools/schedule-level-payment-dv01/ | -0.26503 |
| Level-payment debt weighted principal life | /tools/schedule-level-payment-wal/ | 2.87175 years |
| Level-payment debt total scheduled interest | /tools/schedule-level-payment-interest/ | 172.30507 |
| Level-payment debt total scheduled cash | /tools/schedule-level-payment-cash/ | 1,172.30507 |
| Level-payment debt schedule nominal yield | /tools/schedule-level-payment-yield/ | 5.22767 % |
| Level-payment debt terminal cash with reinvestment | /tools/schedule-level-payment-reinvestment/ | 1,283.64134 |
| Escalating-coupon bond schedule price | /tools/schedule-escalating-coupon-price/ | 1,055.2815 |
| Escalating-coupon bond cash-flow Macaulay duration | /tools/schedule-escalating-coupon-macaulay/ | 4.39978 years |
| Escalating-coupon bond cash-flow modified duration | /tools/schedule-escalating-coupon-modified/ | 4.29247 years |
| Escalating-coupon bond cash-flow convexity | /tools/schedule-escalating-coupon-convexity/ | 22.00582 years² |
| Escalating-coupon bond schedule signed DV01 | /tools/schedule-escalating-coupon-dv01/ | -0.45286 |
| Escalating-coupon bond weighted principal life | /tools/schedule-escalating-coupon-wal/ | 5 years |
| Escalating-coupon bond total scheduled interest | /tools/schedule-escalating-coupon-interest/ | 313.79589 |
| Escalating-coupon bond total scheduled cash | /tools/schedule-escalating-coupon-cash/ | 1,313.79589 |
| Escalating-coupon bond schedule nominal yield | /tools/schedule-escalating-coupon-yield/ | 5.79483 % |
| Escalating-coupon bond terminal cash with reinvestment | /tools/schedule-escalating-coupon-reinvestment/ | 1,343.04258 |
| Indexed-principal bond schedule price | /tools/schedule-indexed-principal-price/ | 1,139.31652 |
| Indexed-principal bond cash-flow Macaulay duration | /tools/schedule-indexed-principal-macaulay/ | 4.43852 years |
| Indexed-principal bond cash-flow modified duration | /tools/schedule-indexed-principal-modified/ | 4.33026 years |
| Indexed-principal bond cash-flow convexity | /tools/schedule-indexed-principal-convexity/ | 22.2749 years² |
| Indexed-principal bond schedule signed DV01 | /tools/schedule-indexed-principal-dv01/ | -0.49323 |
| Indexed-principal bond weighted principal life | /tools/schedule-indexed-principal-wal/ | 5 years |
| Indexed-principal bond total scheduled interest | /tools/schedule-indexed-principal-interest/ | 316.91832 |
| Indexed-principal bond total scheduled cash | /tools/schedule-indexed-principal-cash/ | 1,420.99912 |
| Indexed-principal bond schedule nominal yield | /tools/schedule-indexed-principal-yield/ | 7.5818 % |
| Indexed-principal bond terminal cash with reinvestment | /tools/schedule-indexed-principal-reinvestment/ | 1,450.53682 |

## Rates & credit derivatives (73)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| FRA settlement | /tools/fra-settlement/ | 4,878.04878 |
| Swap annuity PVBP | /tools/swap-pvbp/ | 445.18223 |
| Black caplet | /tools/caplet-black/ | 1,514.65573 |
| Credit hazard approximation | /tools/credit-hazard-rate/ | 2.5 % |
| Cumulative default probability | /tools/credit-default-probability/ | 11.75031 % |
| Loss given default | /tools/credit-loss-given-default/ | 60 % |
| Credit expected loss | /tools/credit-expected-loss/ | 12,000 |
| Survival probability | /tools/survival-probability/ | 88.24969 % |
| Continuous discount factor | /tools/continuous-discount-factor/ | 0.95123 |
| Simple discount factor | /tools/simple-discount-factor/ | 0.95238 |
| Discount-implied zero rate | /tools/discount-implied-zero-rate/ | 5.12933 % |
| Discount-implied forward rate | /tools/discount-implied-forward/ | 5.49451 % |
| FRA end-period payoff | /tools/forward-rate-agreement-payoff/ | 2,500 |
| Fixed swap leg present value | /tools/swap-fixed-leg-pv/ | 1,76,000 |
| Swap par rate from discounts | /tools/swap-par-rate/ | 4.54545 % |
| Flat-hazard CDS spread approximation | /tools/cds-flat-spread/ | 120 bps |
| Conditional default probability | /tools/conditional-default-probability/ | 1.98013 % |
| Risky zero recovery-at-maturity PV | /tools/risky-zero-bond-pv/ | 949.3745 |
| Rate change in basis points | /tools/rate-basis-points-conversion/ | 25 bps |
| Continuous forward from zero rates | /tools/continuous-forward-from-zero-rates/ | 6 % |
| Forward discount factor | /tools/forward-discount-ratio/ | 0.9375 |
| Simple to continuous rate over a tenor | /tools/simple-rate-to-continuous/ | 4.93852 % |
| Continuous to simple rate over a tenor | /tools/continuous-rate-to-simple/ | 5.06302 % |
| Deposit interest with day basis | /tools/deposit-maturity-interest/ | 1,250 |
| FRA strike inferred from settlement | /tools/fra-strike-from-settlement/ | 4.985 % |
| Payer swap PV from par rate | /tools/payer-swap-pv-from-par-rate/ | 40,000 |
| Swap coupon basis-point value | /tools/swap-coupon-bpv/ | 400 |
| Flat daily-compounded overnight interest | /tools/ois-compounded-flat-interest/ | 4,175.06876 |
| Hazard from cumulative default probability | /tools/default-intensity-from-probability/ | 2.10721 % |
| Unconditional interval default probability | /tools/marginal-default-probability/ | 1.94092 % |
| Single-exposure credit loss deviation | /tools/credit-unexpected-loss-single/ | 11,757.55077 |
| Discounted single-date credit loss | /tools/discounted-credit-expected-loss/ | 2,282.95062 |
| CDS upfront from running spread | /tools/cds-upfront-spread-approximation/ | 20,000 |
| Black-76 forward call value | /tools/forward-black-call-value/ | 7.57709 |
| Black-76 forward put value | /tools/forward-black-put-value/ | 7.57709 |
| Black-76 forward call delta | /tools/forward-black-call-delta/ | 0.5135 |
| Black-76 forward put delta | /tools/forward-black-put-delta/ | -0.43773 |
| Black-76 forward gamma | /tools/forward-black-gamma/ | 0.01888 |
| Black-76 forward vega | /tools/forward-black-vega/ | 0.37759 / vol point |
| Black-76 forward call theta | /tools/forward-black-call-theta/ | -0.00931 / day |
| Black-76 forward put theta | /tools/forward-black-put-theta/ | -0.00931 / day |
| Black-76 forward call rho | /tools/forward-black-call-rho/ | -0.07577 / rate point |
| Black-76 forward put rho | /tools/forward-black-put-rho/ | -0.07577 / rate point |
| Bachelier forward call value | /tools/forward-normal-call-value/ | 1.89743 |
| Bachelier forward put value | /tools/forward-normal-put-value/ | 1.89743 |
| Bachelier forward call delta | /tools/forward-normal-call-delta/ | 0.47561 |
| Bachelier forward put delta | /tools/forward-normal-put-delta/ | -0.47561 |
| Bachelier forward gamma | /tools/forward-normal-gamma/ | 0.0759 |
| Bachelier forward vega | /tools/forward-normal-vega/ | 0.37949 / absolute vol unit |
| Bachelier forward call theta | /tools/forward-normal-call-theta/ | -0.00234 / day |
| Bachelier forward put theta | /tools/forward-normal-put-theta/ | -0.00234 / day |
| Bachelier forward call rho | /tools/forward-normal-call-rho/ | -0.01897 / rate point |
| Bachelier forward put rho | /tools/forward-normal-put-rho/ | -0.01897 / rate point |
| Linear zero curve zero rate | /tools/curve-linear-zero-zero-rate/ | 4 % |
| Linear zero curve discount factor | /tools/curve-linear-zero-discount-factor/ | 0.81873 |
| Linear zero curve instantaneous forward | /tools/curve-linear-zero-instantaneous-forward/ | 5 % |
| Linear zero curve annual par coupon | /tools/curve-linear-zero-annual-par-coupon/ | 4.04789 % |
| Quadratic zero curve zero rate | /tools/curve-quadratic-zero-zero-rate/ | 4.25 % |
| Quadratic zero curve discount factor | /tools/curve-quadratic-zero-discount-factor/ | 0.80856 |
| Quadratic zero curve instantaneous forward | /tools/curve-quadratic-zero-instantaneous-forward/ | 5.75 % |
| Quadratic zero curve annual par coupon | /tools/curve-quadratic-zero-annual-par-coupon/ | 4.29314 % |
| Exponential zero curve zero rate | /tools/curve-exponential-zero-zero-rate/ | 3.83583 % |
| Exponential zero curve discount factor | /tools/curve-exponential-zero-discount-factor/ | 0.82548 |
| Exponential zero curve instantaneous forward | /tools/curve-exponential-zero-instantaneous-forward/ | 4.24625 % |
| Exponential zero curve annual par coupon | /tools/curve-exponential-zero-annual-par-coupon/ | 3.88248 % |
| Nelson–Siegel curve zero rate | /tools/curve-nelson-siegel-zero-rate/ | 3.55075 % |
| Nelson–Siegel curve discount factor | /tools/curve-nelson-siegel-discount-factor/ | 0.83733 |
| Nelson–Siegel curve instantaneous forward | /tools/curve-nelson-siegel-instantaneous-forward/ | 4.04104 % |
| Nelson–Siegel curve annual par coupon | /tools/curve-nelson-siegel-annual-par-coupon/ | 3.58942 % |
| Svensson curve zero rate | /tools/curve-svensson-zero-rate/ | 3.68287 % |
| Svensson curve discount factor | /tools/curve-svensson-discount-factor/ | 0.83182 |
| Svensson curve instantaneous forward | /tools/curve-svensson-instantaneous-forward/ | 4.22498 % |
| Svensson curve annual par coupon | /tools/curve-svensson-annual-par-coupon/ | 3.72282 % |

## FX, commodities & futures (32)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| FX forward outright | /tools/fx-forward/ | 86.29326 |
| FX forward points | /tools/fx-forward-points/ | 17,932.63363 pips |
| Garman–Kohlhagen call | /tools/fx-option-call/ | 7.01699 |
| Commodity futures carry | /tools/commodity-futures-carry/ | 89.35804 |
| Futures roll yield | /tools/futures-roll-yield/ | -3.84615 % |
| FX hedge notional | /tools/fx-hedge-notional/ | 7,50,000 |
| Futures hedge contracts | /tools/futures-contract-count/ | 4.4 contracts |
| FX cross rate | /tools/fx-cross-rate/ | 0.88 |
| Inverse FX quote | /tools/fx-inverse-quote/ | 0.90909 |
| FX conversion after spread | /tools/fx-conversion-spread/ | 10,945 |
| FX pip value in quote currency | /tools/fx-pip-value/ | 10 |
| FX forward premium annualized | /tools/fx-forward-premium-annualized/ | 1.81818 % |
| FX forward mark-to-market | /tools/fx-forward-mark-to-market/ | 1,920 |
| Long futures P&L | /tools/futures-long-pnl/ | 25,000 |
| Futures basis | /tools/futures-basis/ | 2 |
| Implied convenience yield | /tools/commodity-convenience-yield/ | 4.53074 % |
| Minimum-variance futures hedge ratio | /tools/minimum-variance-hedge-ratio/ | 1 |
| FX bid-ask spread in basis points | /tools/fx-bid-ask-spread-bps/ | 180.18018 bps |
| FX round-trip spread loss | /tools/fx-round-trip-spread-loss/ | 178.57143 |
| FX sell execution shortfall | /tools/fx-execution-shortfall/ | 200 |
| Partially hedged FX sale proceeds | /tools/fx-partially-hedged-proceeds/ | 11,300 |
| Foreign-deposit home-currency return | /tools/fx-deposit-carry-return/ | 9.2 % |
| Triangular FX cycle return | /tools/fx-triangular-cycle-return/ | 2 % |
| Unhedged foreign investment return | /tools/fx-unhedged-home-return/ | 15.5 % |
| FX forward with simple deposit rates | /tools/fx-forward-simple-rates/ | 1.2233 |
| Forward points to outright FX | /tools/fx-forward-points-to-outright/ | 1.1025 |
| Futures tick value | /tools/futures-tick-value/ | 12.5 |
| Futures signed notional exposure | /tools/futures-notional-exposure/ | 12,50,000 |
| Equity futures implied financing | /tools/futures-implied-financing/ | 6 % |
| Equity futures fair value with cash dividends | /tools/equity-futures-cash-dividend-fair-value/ | 5,050 |
| Futures calendar-spread P&L | /tools/futures-calendar-spread-pnl/ | 3,000 |
| Commodity forward with cash storage | /tools/commodity-storage-cash-carry/ | 86.20423 |

## Fee, tax & margin scenarios (55)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Turnover-based fee | /tools/turnover-fee/ | 75 |
| Capital gain tax scenario | /tools/capital-gain-tax-scenario/ | 18,750 |
| Stamp duty scenario | /tools/turnover-stamp-scenario/ | 15 |
| Initial margin scenario | /tools/margin-requirement/ | 90,000 |
| Post-tax income yield | /tools/post-tax-yield/ | 5.25 % |
| Round-trip trading cost | /tools/round-trip-trading-cost/ | 25 |
| Break-even sale price after fees | /tools/break-even-sale-price/ | 100.2002 |
| Net capital gain after allowance | /tools/net-capital-gain/ | 8,200 |
| Tax-equivalent yield | /tools/tax-equivalent-yield/ | 5.71429 % |
| Gross income for net target | /tools/gross-up-net-income/ | 66,666.66667 |
| Effective account leverage | /tools/margin-leverage/ | 5 × |
| Maintenance margin surplus | /tools/maintenance-margin-surplus/ | 10,000 |
| Long stock margin-call price | /tools/long-margin-call-price/ | 66.66667 |
| Short stock margin-call price | /tools/short-margin-call-price/ | 115.38462 |
| Compounded annual fee drag | /tools/fee-drag-future-value/ | 1,000 |
| Effective tax rate scenario | /tools/tax-effective-rate/ | 20 % |
| Two-bracket tax scenario | /tools/tax-two-bracket-liability/ | 11,000 |
| Deduction tax savings scenario | /tools/tax-deduction-savings/ | 2,500 |
| Tax after nonrefundable credit | /tools/tax-credit-net-liability/ | 3,000 |
| Tax with loss offset limit | /tools/tax-loss-offset-scenario/ | 1,400 |
| Unused tax loss balance | /tools/tax-loss-carryforward-balance/ | 7,000 |
| Tax-deferred account net withdrawal | /tools/tax-deferred-account-net-value/ | 80,000 |
| Taxable investment liquidation value | /tools/tax-investment-gain-net-value/ | 1,16,000 |
| Net dividend after withholding | /tools/tax-dividend-net-income/ | 850 |
| Gross dividend for net cash target | /tools/tax-gross-dividend-target/ | 1,000 |
| Two-tier transaction fee | /tools/fee-tiered-turnover/ | 125 |
| Minimum commission scenario | /tools/fee-minimum-commission/ | 5 |
| Capped commission scenario | /tools/fee-capped-commission/ | 20 |
| Performance fee above high-water mark | /tools/fee-performance-high-water-mark/ | 4,000 |
| Investment net of entry and exit fees | /tools/fee-entry-exit-investment/ | 10,781.1 |
| Prorated custody fee | /tools/fee-custody-proration/ | 50 |
| Flat plus asset-based adviser fee | /tools/fee-adviser-flat-plus-assets/ | 1,500 |
| Short stock account equity | /tools/margin-short-stock-equity/ | 4,000 |
| Long stock account equity | /tools/margin-long-stock-equity/ | 6,000 |
| Margin debit interest | /tools/margin-interest-day-count/ | 100 |
| Three-fill execution VWAP | /tools/execution-three-fill-vwap/ | 100.25 |
| Buy-order implementation shortfall | /tools/execution-buy-implementation-shortfall/ | 620 |
| Sell-order implementation shortfall | /tools/execution-sell-implementation-shortfall/ | -580 |
| Unfilled buy-order opportunity cost | /tools/execution-buy-opportunity-cost/ | 200 |
| Order fill rate | /tools/execution-fill-rate/ | 80 % |
| Execution volume participation | /tools/execution-participation/ | 4 % |
| Signed effective spread | /tools/execution-effective-spread/ | 20 bps |
| Signed realized spread | /tools/execution-realized-spread/ | 10 bps |
| Signed midpoint price impact | /tools/execution-price-impact/ | 10 bps |
| Two-level ask-book purchase cost | /tools/execution-two-level-buy-cost/ | 15,050 |
| Whole units affordable including per-unit fee | /tools/execution-budget-units/ | 100 units |
| Buy venue routing cost difference | /tools/execution-venue-cost-saving/ | 10 |
| Per-unit commission with minimum | /tools/execution-minimum-commission/ | 2 |
| Percentage commission with cap | /tools/execution-capped-commission/ | 50 |
| Marginal two-tier commission | /tools/execution-tiered-commission/ | 12.5 |
| Mixed maker/taker execution fees | /tools/execution-maker-taker-charge/ | 0 |
| Quantity-weighted execution price deviation | /tools/execution-fill-dispersion/ | 0.82916 |
| Executed round-trip net trading P&L | /tools/execution-round-trip-net/ | 190 |
| Trade clearing and ticket charge | /tools/execution-clearing-charge/ | 7 |
| Matched passive round-trip spread capture | /tools/execution-spread-capture/ | 200 |

## Corporate finance (243)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Weighted cost of capital | /tools/wacc/ | 9.9 % |
| Perpetuity terminal value | /tools/terminal-value/ | 31,25,000 |
| ROIC spread | /tools/roic-spread/ | 6 percentage points |
| SaaS magic number | /tools/saas-magic-number/ | 1.2 |
| Equity financing dilution | /tools/equity-dilution/ | 25 % |
| CAPM required return | /tools/capm-return/ | 11.2 % |
| Unlevered equity beta | /tools/unlevered-beta/ | 1.09091 |
| Levered equity beta | /tools/levered-beta/ | 1.375 |
| Economic value added | /tools/economic-value-added/ | 50,000 |
| Enterprise value bridge | /tools/enterprise-value/ | 12,00,000 |
| Rule of 40 | /tools/rule-of-forty/ | 45 percentage points |
| Gross-profit customer LTV | /tools/customer-ltv/ | 4,000 |
| Customer acquisition payback | /tools/cac-payback/ | 10 months |
| Current ratio | /tools/current-ratio/ | 2 × |
| Quick ratio | /tools/quick-ratio/ | 1.4 × |
| Cash ratio | /tools/cash-ratio/ | 0.5 × |
| Gross profit margin | /tools/gross-profit-margin/ | 40 % |
| Operating profit margin | /tools/operating-profit-margin/ | 15 % |
| Interest coverage | /tools/interest-coverage/ | 5 × |
| Debt service coverage | /tools/debt-service-coverage/ | 1.5 × |
| Cash conversion cycle | /tools/cash-conversion-cycle/ | 45 days |
| Break-even unit sales | /tools/break-even-unit-sales/ | 5,000 units |
| Free cash flow to firm | /tools/free-cash-flow-to-firm/ | 1,20,000 |
| Return on equity | /tools/return-on-equity/ | 12 % |
| Return on assets | /tools/return-on-assets/ | 6 % |
| Asset turnover | /tools/asset-turnover/ | 1.5 × |
| Equity multiplier | /tools/equity-multiplier/ | 2 × |
| DuPont return on equity | /tools/dupont-roe/ | 12 % |
| Net profit margin | /tools/net-profit-margin/ | 4 % |
| EBITDA margin | /tools/ebitda-margin/ | 20 % |
| Net debt | /tools/net-debt/ | 600 |
| Net debt to EBITDA | /tools/net-debt-ebitda/ | 2 × |
| Debt to equity | /tools/debt-to-equity/ | 0.8 × |
| Debt to capital | /tools/debt-to-capital/ | 40 % |
| Basic earnings per share | /tools/earnings-per-share/ | 2 |
| Price to earnings | /tools/price-earnings/ | 15 × |
| Price to book | /tools/price-book/ | 1.5 × |
| Price to sales | /tools/price-sales/ | 0.5 × |
| Dividend yield | /tools/dividend-yield/ | 5 % |
| Dividend payout ratio | /tools/dividend-payout/ | 40 % |
| Earnings retention ratio | /tools/earnings-retention/ | 60 % |
| Retention-based growth | /tools/sustainable-growth/ | 7.2 % |
| Free cash flow to equity | /tools/free-cash-flow-to-equity/ | 110 |
| Net working capital | /tools/net-working-capital/ | 200 |
| Inventory turnover | /tools/inventory-turnover/ | 6 × |
| Receivables turnover | /tools/receivables-turnover/ | 12 × |
| Payables turnover | /tools/payables-turnover/ | 5 × |
| Days inventory outstanding | /tools/days-inventory/ | 60 days |
| Days sales outstanding | /tools/days-sales-outstanding/ | 30 days |
| Days payable outstanding | /tools/days-payable-outstanding/ | 72 days |
| Enterprise value to EBITDA | /tools/enterprise-ebitda/ | 8 × |
| Earnings yield | /tools/earnings-yield/ | 5 % |
| Book value per common share | /tools/book-value-per-share/ | 20 |
| Monthly recurring revenue | /tools/saas-monthly-recurring-revenue/ | 50,000 |
| Annual recurring revenue run rate | /tools/saas-annual-recurring-revenue/ | 6,00,000 |
| Net revenue retention | /tools/saas-net-revenue-retention/ | 105 % |
| Gross revenue retention | /tools/saas-gross-revenue-retention/ | 85 % |
| Customer logo churn | /tools/saas-logo-churn/ | 2 % |
| Annualized customer churn | /tools/saas-monthly-to-annual-churn/ | 21.52833 % |
| Expected customer lifetime | /tools/saas-customer-lifetime/ | 50 months |
| Customer acquisition cost | /tools/saas-customer-acquisition-cost/ | 500 |
| Customer LTV to CAC | /tools/saas-ltv-cac-ratio/ | 3 × |
| Startup burn multiple | /tools/saas-burn-multiple/ | 1.5 × |
| Startup cash runway | /tools/saas-cash-runway/ | 12 months |
| SaaS recurring-revenue quick ratio | /tools/saas-quick-ratio/ | 3.33333 × |
| Net new monthly recurring revenue | /tools/saas-net-new-mrr/ | 3,500 |
| Average recurring revenue per account | /tools/saas-average-revenue-per-account/ | 50 |
| Cohort revenue expansion rate | /tools/saas-expansion-rate/ | 20 % |
| Annual revenue per employee | /tools/saas-revenue-per-employee/ | 1,00,000 |
| New ARR per sales spend | /tools/saas-sales-efficiency/ | 1.5 × |
| Acquisition budget for growth target | /tools/saas-cac-budget/ | 1,00,000 |
| Expected surviving customer cohort | /tools/saas-cohort-survivors/ | 810 accounts |
| Discounted customer lifetime gross profit | /tools/saas-discounted-customer-ltv/ | 1,333.33333 |
| Unit contribution margin | /tools/business-unit-contribution/ | 20 |
| Contribution margin ratio | /tools/business-contribution-margin-ratio/ | 40 % |
| Break-even revenue | /tools/business-break-even-revenue/ | 2,50,000 |
| Units for target operating profit | /tools/business-target-profit-units/ | 6,000 units |
| Sales margin of safety | /tools/business-margin-of-safety/ | 16.66667 % |
| Degree of operating leverage | /tools/business-operating-leverage/ | 2 × |
| Degree of financial leverage | /tools/business-financial-leverage/ | 1.25 × |
| Selling price from cost markup | /tools/business-markup-price/ | 50 |
| Selling price for target gross margin | /tools/business-margin-target-price/ | 50 |
| Volume increase to offset a price cut | /tools/business-discount-volume-hurdle/ | 33.33333 % |
| Level-cash-flow project NPV | /tools/project-level-cashflow-npv/ | 1,372.36031 |
| Project profitability index | /tools/project-profitability-index/ | 1.2 × |
| Equivalent annual project value | /tools/project-equivalent-annual-value/ | 527.59496 |
| Simple project payback | /tools/project-simple-payback/ | 4 years |
| Present value of terminal salvage | /tools/project-terminal-salvage-pv/ | 3,104.60662 |
| After-tax asset sale proceeds | /tools/project-after-tax-salvage/ | 4,500 |
| Project operating cash flow | /tools/project-operating-cash-flow/ | 3,250 |
| Incremental working capital funding | /tools/project-incremental-working-capital/ | 15,000 |
| Capital recovery factor | /tools/project-capital-recovery-factor/ | 0.2638 |
| Equivalent annual asset cost | /tools/project-equivalent-annual-cost/ | 3,310.37985 |
| Benefit-cost ratio | /tools/project-benefit-cost-ratio/ | 1.5 × |
| Annual revenue for zero project NPV | /tools/project-npv-break-even-revenue/ | 4,000 |
| Straight-line annual depreciation | /tools/depreciation-straight-line/ | 1,800 |
| Straight-line book value | /tools/depreciation-book-value/ | 6,400 |
| Double-declining annual depreciation | /tools/depreciation-double-declining/ | 2,400 |
| Sum-of-years-digits depreciation | /tools/depreciation-sum-years-digits/ | 2,400 |
| Units-of-production depreciation | /tools/depreciation-units-production/ | 1,800 |
| Depreciation tax shield | /tools/depreciation-tax-shield/ | 500 |
| Pre-money equity value | /tools/valuation-pre-money/ | 10,00,000 |
| Post-money equity value | /tools/valuation-post-money/ | 12,00,000 |
| Primary investor ownership | /tools/valuation-investor-ownership/ | 16.66667 % |
| Financing round share price | /tools/valuation-round-share-price/ | 10 |
| New shares issued in round | /tools/valuation-new-shares/ | 20,000 shares |
| Founder ownership after round | /tools/valuation-founder-dilution/ | 64 % |
| Equity proceeds at enterprise exit | /tools/valuation-exit-equity-proceeds/ | 17,50,000 |
| Investment multiple on capital | /tools/valuation-investment-moic/ | 3 × |
| Distributed to paid-in capital | /tools/valuation-distributed-to-paid-in/ | 1.5 × |
| Residual to paid-in capital | /tools/valuation-residual-to-paid-in/ | 0.8 × |
| Simple fund carried interest | /tools/valuation-carried-interest/ | 16,000 |
| Fund management fee | /tools/valuation-management-fee/ | 10,000 |
| Six-date cash-flow NPV | /tools/cashflows-npv/ | -52.30331 |
| Conventional five-year project IRR | /tools/cashflows-irr/ | 7.93083 % |
| Five-year cash-flow MIRR | /tools/cashflows-mirr/ | 8.82447 % |
| Five-year cash-flow payback | /tools/cashflows-simple-payback/ | 4 years |
| Five-year discounted cash-flow payback | /tools/cashflows-discounted-payback/ | 4.5795 years |
| Five-year cash-flow profitability index | /tools/cashflows-profitability-index/ | 0.9477 |
| Cash receipt Macaulay duration | /tools/cashflows-receipt-duration/ | 2.81013 years |
| Five-year undiscounted cash profit | /tools/cashflows-net-cash-profit/ | 250 |
| Cash receipt modified duration | /tools/cashflows-receipt-modified-duration/ | 2.55466 years |
| Reinvested annual receipts at year five | /tools/cashflows-reinvested-receipt-value/ | 1,526.275 |
| Invoice early-payment discount | /tools/invoice-early-payment-discount/ | 200 |
| Annualized cost of foregoing invoice discount | /tools/invoice-discount-forgone-apr/ | 37.2449 % |
| Factoring initial cash advance | /tools/factoring-initial-advance/ | 8,000 |
| Factoring service charge | /tools/factoring-service-fee/ | 120 |
| Factoring retained reserve | /tools/factoring-retained-reserve/ | 2,000 |
| Factoring final reserve release | /tools/factoring-final-reserve-release/ | 1,700 |
| Invoice financing all-in cost | /tools/invoice-financing-all-in-cost/ | 178.90411 |
| Two-invoice weighted collection days | /tools/invoice-weighted-collection-days/ | 50 days |
| Overdue invoice balance with simple interest | /tools/invoice-overdue-balance/ | 10,250 |
| Imported goods landed unit cost | /tools/import-landed-unit-cost/ | 11.6 |
| Economic order quantity | /tools/inventory-economic-order-quantity/ | 707.10678 units |
| Inventory orders per year | /tools/inventory-orders-per-year/ | 20 orders |
| Inventory order cycle length | /tools/inventory-order-cycle-days/ | 18 days |
| Average cycle stock | /tools/inventory-average-cycle-stock/ | 350 units |
| Annual inventory holding cost | /tools/inventory-annual-holding-cost/ | 700 |
| Annual inventory ordering cost | /tools/inventory-annual-ordering-cost/ | 1,000 |
| Inventory ordering plus holding cost | /tools/inventory-relevant-annual-cost/ | 1,500 |
| Deterministic inventory reorder point | /tools/inventory-deterministic-reorder-point/ | 600 units |
| Safety stock with random daily demand | /tools/inventory-demand-safety-stock/ | 99 units |
| Safety stock with random lead time | /tools/inventory-lead-time-safety-stock/ | 330 units |
| Safety stock with demand and lead uncertainty | /tools/inventory-joint-uncertainty-stock/ | 338.14938 units |
| Annual saving from moving to EOQ | /tools/inventory-eoq-cost-saving/ | 85.78644 |
| Cash released by inventory-day reduction | /tools/working-capital-inventory-release/ | 10,000 |
| Cash released by collection-day reduction | /tools/working-capital-receivables-release/ | 10,000 |
| Cash retained by payment-day extension | /tools/working-capital-payables-extension/ | 15,000 |
| Annual working-capital financing charge | /tools/working-capital-financing-charge/ | 6,000 |
| Inventory obsolescence provision | /tools/inventory-obsolescence-provision/ | 10,000 |
| Revenue after inventory markdown | /tools/inventory-markdown-revenue/ | 40,000 |
| Order contribution after fulfillment | /tools/trade-order-contribution/ | 280 |
| Revenue net of expected returns | /tools/trade-return-adjusted-revenue/ | 44,500 |
| Gordon dividend equity value | /tools/equity-gordon-dividend-value/ | 50 |
| Two-stage dividend equity value | /tools/equity-two-stage-dividend-value/ | 46.21604 |
| One-period residual-income equity value | /tools/equity-one-year-residual-income-value/ | 1,045.45455 |
| Return on invested capital | /tools/corporate-return-on-invested-capital/ | 15 % |
| Operating reinvestment rate | /tools/corporate-reinvestment-rate/ | 40 % |
| Growth from reinvestment and ROIC | /tools/corporate-growth-from-reinvestment/ | 6 % |
| Reinvestment required for growth | /tools/corporate-reinvestment-for-growth/ | 60,000 |
| After-tax cost of debt | /tools/corporate-after-tax-debt-cost/ | 6 % |
| Treasury-stock incremental shares | /tools/equity-treasury-stock-dilution/ | 5,000 shares |
| Diluted EPS with option dilution | /tools/equity-diluted-eps-options/ | 1.81818 |
| EPS after cash-funded buyback | /tools/equity-buyback-eps/ | 2.10526 |
| EPS after debt-funded buyback | /tools/equity-debt-funded-buyback-eps/ | 1.97895 |
| All-stock acquisition combined EPS | /tools/equity-all-stock-acquisition-eps/ | 2.18182 |
| Net cash per common share | /tools/equity-net-cash-per-share/ | 4 |
| Enterprise value to sales | /tools/valuation-ev-to-sales/ | 2 × |
| Equity price to free cash flow | /tools/valuation-price-to-free-cash-flow/ | 10 × |
| Equity free-cash-flow yield | /tools/valuation-free-cash-flow-yield/ | 10 % |
| Price-earnings to growth ratio | /tools/valuation-peg-ratio/ | 2 × |
| Steady-growth justified forward P/E | /tools/valuation-justified-forward-pe/ | 6.66667 × |
| CAPM-implied market risk premium | /tools/valuation-implied-equity-risk-premium/ | 5 % |
| Two-segment revenue forecast | /tools/corporate-segment-revenue-forecast/ | 10,80,000 |
| Operating profit after incremental sales | /tools/corporate-incremental-profit/ | 1,50,000 |
| Financial break-even EBIT | /tools/corporate-financial-break-even-ebit/ | 40,000 |
| Income available to common equity | /tools/corporate-common-income-after-preferred/ | 85,000 |
| Operating cash-flow margin | /tools/corporate-operating-cash-flow-margin/ | 15 % |
| Cash-flow accrual ratio | /tools/corporate-accruals-to-assets/ | -2 % |
| Operating cash conversion of earnings | /tools/corporate-cash-earnings-conversion/ | 120 % |
| Dividend earnings coverage | /tools/equity-dividend-earnings-coverage/ | 2.5 × |
| Dividend per-share growth | /tools/equity-dividend-growth/ | 10 % |
| Common dividend cash requirement | /tools/equity-dividend-cash-requirement/ | 1,00,000 |
| Lease payment liability in arrears | /tools/lease-arrears-liability/ | 51,725.56075 |
| Lease payment value in advance | /tools/lease-advance-liability/ | 51,984.18855 |
| Lease rent with terminal residual | /tools/lease-residual-payment/ | 1,646.62412 |
| Residual implied by lease rent | /tools/lease-implied-residual/ | 23,252.96644 |
| Lessor net investment with residual | /tools/lease-net-investment/ | 97,588.34113 |
| Lease first-month financing interest | /tools/lease-first-interest/ | 400 |
| Lease first-month principal reduction | /tools/lease-first-principal/ | 1,200 |
| Lease liability after payment k | /tools/lease-remaining-liability/ | 68,128.50845 |
| Lease total financing charge | /tools/lease-total-finance-charge/ | 13,239.1028 |
| Lease principal due in next year | /tools/lease-current-principal/ | 14,632.38875 |
| Lease liability beyond next year | /tools/lease-noncurrent-principal/ | 68,128.50845 |
| Straight-line rent with free months | /tools/lease-straight-line-rent/ | 1,900 |
| Unexpired prepaid rent balance | /tools/lease-prepaid-rent/ | 9,000 |
| Accrued straight-line lease rent | /tools/lease-accrued-rent/ | 4,800 |
| Initial use-asset scenario | /tools/lease-initial-use-asset/ | 81,000 |
| Monthly use-asset amortization scenario | /tools/lease-use-asset-amortization/ | 1,350 |
| Leased asset impairment scenario | /tools/lease-asset-write-down/ | 15,000 |
| Lease rent modification PV change | /tools/lease-modification-change/ | 10,345.11215 |
| Residual guarantee present value | /tools/lease-guarantee-pv/ | 3,706.86098 |
| Refundable lease deposit opportunity cost | /tools/lease-deposit-opportunity-cost/ | 2,586.27804 |
| Lease purchase-option exercise amount PV | /tools/lease-purchase-option-pv/ | 14,827.44392 |
| Lease versus buy present cost difference | /tools/lease-lease-versus-buy/ | 2,760.8972 |
| Vehicle lease excess-distance charge | /tools/lease-excess-distance/ | 600 |
| Lease early-exit settlement scenario | /tools/lease-early-exit/ | 2,000 |
| Vehicle lease money-factor payment | /tools/lease-money-factor-payment/ | 429.33333 |
| Money-factor approximate nominal APR | /tools/lease-money-factor-apr/ | 4.8 % |
| Lease adjusted capitalized cost | /tools/lease-adjusted-capital/ | 30,000 |
| Lease payment with supplied tax | /tools/lease-rent-tax/ | 540 |
| Undiscounted lease ownership-period outlay | /tools/lease-all-in-cost/ | 31,300 |
| Annually escalating lease rent PV | /tools/lease-rent-escalation-pv/ | 54,729.76808 |
| Material purchase price variance | /tools/budget-material-price/ | 500 |
| Material usage variance | /tools/budget-material-usage/ | 500 |
| Labor hourly-rate variance | /tools/budget-labor-rate/ | 1,000 |
| Labor efficiency variance | /tools/budget-labor-efficiency/ | 1,000 |
| Variable overhead spending variance | /tools/budget-variable-overhead-spending/ | 2,000 |
| Variable overhead efficiency variance | /tools/budget-variable-overhead-efficiency/ | 1,000 |
| Fixed overhead spending variance | /tools/budget-fixed-overhead-spending/ | 5,000 |
| Fixed overhead production-volume variance | /tools/budget-fixed-overhead-volume/ | 5,000 |
| Sales selling-price variance | /tools/budget-sales-price/ | 1,000 |
| Sales volume contribution variance | /tools/budget-sales-volume-contribution/ | 800 |
| Flexible operating-cost budget | /tools/budget-flexible-budget-cost/ | 1,70,000 |
| Actual cost versus flexible budget | /tools/budget-flex-budget-variance/ | 10,000 |
| Production budget required units | /tools/budget-production-units/ | 10,500 units |
| Material purchase budget units | /tools/budget-material-purchase-units/ | 21,000 units |
| Direct labor cost budget | /tools/budget-direct-labor-budget/ | 1,00,000 |
| Two-period sales cash collections | /tools/budget-cash-collections/ | 1,80,000 |
| Two-period purchase cash payments | /tools/budget-cash-purchases-paid/ | 86,000 |
| Production capacity utilization | /tools/budget-capacity-utilization/ | 80 % |
| Throughput per bottleneck hour | /tools/budget-bottleneck-throughput/ | 30 per hour |
| Contribution at constrained capacity | /tools/budget-constrained-profit/ | 45,000 |
| Special-order incremental profit | /tools/budget-special-order/ | 4,000 |
| Make-versus-buy relevant cost difference | /tools/budget-make-or-buy/ | -5,000 |
| Temporary shutdown incremental benefit | /tools/budget-shutdown-benefit/ | 15,000 |
| Further-processing incremental profit | /tools/budget-process-further/ | 20,000 |
| Gross input needed for saleable output | /tools/budget-scrap-yield/ | 10,000 units |
| Total cost of quality | /tools/budget-quality-cost/ | 35,000 |
| Expected unit warranty cost provision | /tools/budget-warranty-accrual/ | 15,000 |
| Cumulative-average learning-curve labor time | /tools/budget-learning-time/ | 655.36 hours |
| Learning-curve next-block labor hours | /tools/budget-learning-incremental/ | 245.76 hours |
| High-low variable cost estimate | /tools/budget-high-low-variable-cost/ | 10 per unit |

## Wealth, loans & retirement (98)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Loan EMI | /tools/loan-emi/ | 21,695.58083 / month |
| Monthly SIP future value | /tools/sip-future-value/ | 21,69,981.3851 |
| Inflation-adjusted return | /tools/real-return/ | 5.71429 % |
| Retirement corpus target | /tools/fire-corpus/ | 2,57,14,285.71429 |
| Loan-to-value ratio | /tools/loan-to-value/ | 57.14286 % |
| Compound future value | /tools/compound-future-value/ | 14,025.51731 |
| Discounted present value | /tools/discounted-present-value/ | 14,259.72359 |
| Investment CAGR | /tools/investment-cagr/ | 9.85605 % |
| Investment doubling time | /tools/doubling-time/ | 10.24477 years |
| Deposit for a savings target | /tools/savings-target-deposit/ | 610.20502 |
| Loan total interest | /tools/loan-total-interest/ | 39,330.17506 |
| Future purchasing power | /tools/real-future-wealth/ | 1,26,745.53062 |
| Withdrawal budget | /tools/retirement-spending/ | 35,000 |
| Loan outstanding balance | /tools/loan-outstanding-balance/ | 84,481.29326 |
| Loan principal repaid | /tools/loan-principal-repaid/ | 15,518.70674 |
| Loan interest paid to date | /tools/loan-interest-paid-to-date/ | 11,126.21372 |
| Affordable loan principal | /tools/loan-affordable-principal/ | 90,073.45333 |
| Loan balloon balance | /tools/loan-balloon-payment/ | 65,114.98475 |
| Beginning-of-month savings value | /tools/annuity-due-future-value/ | 1,64,698.74354 |
| Growing annuity present value | /tools/growing-annuity-present-value/ | 1,33,316.63394 |
| Finite-horizon retirement income | /tools/retirement-annuity-income/ | 57,830.09913 |
| Emergency fund runway | /tools/emergency-fund-months/ | 6 months |
| Household savings rate | /tools/savings-rate/ | 37.5 % |
| Property net operating income | /tools/property-net-operating-income/ | 18,000 |
| Property capitalization rate | /tools/property-cap-rate/ | 6 % |
| Gross rental yield | /tools/property-gross-rent-yield/ | 8 % |
| Property cash-on-cash return | /tools/property-cash-on-cash/ | 8 % |
| Gross rent multiplier | /tools/property-gross-rent-multiplier/ | 12.5 × |
| Property operating expense ratio | /tools/property-operating-expense-ratio/ | 25 % |
| Property vacancy loss | /tools/property-vacancy-loss/ | 1,200 |
| Property break-even occupancy | /tools/property-break-even-occupancy/ | 75 % |
| Property sale net proceeds | /tools/property-sale-net-proceeds/ | 1,30,000 |
| Property equity | /tools/property-equity/ | 75,000 |
| Property debt yield | /tools/property-debt-yield/ | 8 % |
| Annual to monthly effective rate | /tools/annual-to-monthly-effective/ | 0.94888 % |
| Monthly to annual effective rate | /tools/monthly-to-annual-effective/ | 12.6825 % |
| Nominal to continuous rate | /tools/nominal-to-continuous/ | 11.9404 % |
| Continuous to effective annual rate | /tools/continuous-to-effective/ | 5.12711 % |
| Simple-interest maturity amount | /tools/simple-interest-amount/ | 12,500 |
| Discounted payback with constant cash flow | /tools/discounted-payback-constant/ | 4.25416 years |
| Loan payoff time | /tools/loan-payoff-months/ | 10.58864 months |
| Interest saved by extra loan payments | /tools/loan-extra-payment-interest-savings/ | 248.04862 |
| Refinance fee break-even | /tools/refinance-break-even/ | 20 months |
| Interest-only monthly payment | /tools/interest-only-payment/ | 500 |
| Constant-withdrawal portfolio life | /tools/retirement-withdrawal-years/ | 28.01102 years |
| Growing annual deposits future value | /tools/escalating-deposit-future-value/ | 14,897.71057 |
| Mortgage points break-even | /tools/mortgage-points-break-even/ | 40 months |
| Blended loan interest rate | /tools/blended-loan-interest-rate/ | 8 % |
| Housing cost to income ratio | /tools/budget-housing-cost-ratio/ | 25 % |
| Total debt-to-income ratio | /tools/budget-total-debt-income/ | 35 % |
| Monthly disposable cash flow | /tools/budget-disposable-income/ | 1,500 |
| Household net worth | /tools/budget-net-worth/ | 3,00,000 |
| Liquid net worth | /tools/budget-liquid-net-worth/ | 60,000 |
| Emergency fund target | /tools/budget-emergency-fund-target/ | 18,000 |
| Emergency fund shortfall | /tools/budget-emergency-fund-shortfall/ | 8,000 |
| Months to savings target without returns | /tools/budget-savings-months-no-return/ | 15 months |
| Retirement income replacement ratio | /tools/retirement-income-replacement/ | 75 % |
| Annual retirement income gap | /tools/retirement-annual-income-gap/ | 35,000 |
| Years until target retirement age | /tools/retirement-years-to-target-age/ | 25 years |
| Flat-accrual defined-benefit pension | /tools/retirement-pension-flat-accrual/ | 27,000 |
| Pension lump sum from commutation | /tools/retirement-pension-commutation/ | 1,00,000 |
| Delayed pension income scenario | /tools/retirement-social-income-delay/ | 24,800 |
| Pension delay simple break-even | /tools/retirement-delay-break-even/ | 12.5 years |
| Flat-rate loan total interest | /tools/loan-flat-rate-interest/ | 1,800 |
| Flat-rate loan monthly payment | /tools/loan-flat-rate-payment/ | 327.77778 |
| Loan proceeds after origination fee | /tools/loan-origination-net-proceeds/ | 9,700 |
| Loan prepayment penalty scenario | /tools/loan-prepayment-penalty/ | 500 |
| Debt consolidation monthly saving | /tools/loan-debt-consolidation-payment-saving/ | 150 |
| Ending cash forecast | /tools/treasury-ending-cash-forecast/ | 1,10,000 |
| Minimum cash funding gap | /tools/treasury-minimum-cash-funding-gap/ | 20,000 |
| Committed facility headroom | /tools/treasury-credit-facility-headroom/ | 3,00,000 |
| Unused credit commitment fee | /tools/treasury-unused-commitment-fee/ | 1,000 |
| Interest on two daily balance buckets | /tools/treasury-two-balance-interest/ | 246.57534 |
| Bank earnings-credit allowance | /tools/treasury-earnings-credit/ | 400 |
| Borrowing cost with compensating balance | /tools/treasury-compensating-balance-cost/ | 10 % |
| Debt after cash sweep | /tools/treasury-loan-sweep-balance/ | 70,000 |
| Two-entity net cash pool balance | /tools/treasury-net-pool-balance/ | 60,000 |
| Cash-pooling annual interest benefit | /tools/treasury-pooling-interest-benefit/ | 3,000 |
| Liquidity coverage ratio scenario | /tools/treasury-liquidity-coverage-scenario/ | 120 % |
| Stable funding ratio scenario | /tools/treasury-stable-funding-scenario/ | 110 % |
| Repo collateral top-up | /tools/treasury-repo-collateral-call/ | 2,000 |
| Two-asset collateral financing capacity | /tools/treasury-collateral-two-asset-capacity/ | 1,35,000 |
| Collateral funding shortfall after stress | /tools/treasury-collateral-stress-shortfall/ | 4,500 |
| Operating cash buffer days | /tools/treasury-cash-buffer-days/ | 20 days |
| Cash retained by delaying a payment batch | /tools/treasury-payment-delay-funding/ | 20,000 |
| Deposit early-break income loss | /tools/treasury-deposit-break-cost/ | 1,600 |
| Money-market net quoted yield | /tools/treasury-money-market-net-yield/ | 4.7 % |
| Annual floating-debt interest shock | /tools/treasury-floating-debt-rate-shock/ | 10,000 |
| Blended fixed and floating funding rate | /tools/treasury-fixed-floating-mix-rate/ | 5.8 % |
| Interest budget with scheduled debt reduction | /tools/treasury-interest-budget/ | 54,000 |
| Near-term debt maturity share | /tools/treasury-debt-maturity-share/ | 20 % |
| Refinancing annual interest change | /tools/treasury-refinancing-rate-gap-cost/ | 10,000 |
| Drawn interest plus unused facility fee | /tools/treasury-facility-all-in-interest/ | 50,000 |
| Rate-sensitive asset-liability gap | /tools/treasury-asset-liability-rate-gap/ | -2,00,000 |
| Net interest income shock approximation | /tools/treasury-net-interest-income-shock/ | 2,000 |
| Deposit retention incentive cost | /tools/treasury-deposit-retention-cost/ | 1,000 |
| Fixed-rate hedge interest savings | /tools/treasury-hedged-interest-savings/ | 10,000 |
| Cash-flow forecast percentage error | /tools/treasury-forecast-error-percent/ | 20 % |

## Crypto & DeFi scenarios (45)

| Calculator | Stable route | Default result |
| --- | --- | --- |
| Perpetual funding annualized | /tools/funding-annualized/ | 10.95 % |
| Constant-product impermanent loss | /tools/impermanent-loss/ | -5.7191 % |
| Stablecoin depeg loss | /tools/stablecoin-depeg/ | 3,000 |
| Staking compound APY | /tools/staking-compound-apy/ | 8.32776 % |
| Two-buy average entry cost | /tools/crypto-dca-cost/ | 53,333.33333 |
| Constant-product swap output | /tools/constant-product-swap-output/ | 1,974.31607 |
| Constant-product execution price impact | /tools/constant-product-price-impact/ | 1.2842 % |
| Constant-product required input | /tools/constant-product-required-input/ | 0.50402 |
| Liquidity provider pool share | /tools/liquidity-provider-pool-share/ | 0.9901 % |
| Liquidity provider fee income | /tools/liquidity-provider-fee-income/ | 30 |
| Collateral health factor | /tools/crypto-collateral-health-factor/ | 1.2 × |
| Collateral liquidation price | /tools/crypto-liquidation-price/ | 1,250 |
| Perpetual funding payment | /tools/perpetual-funding-payment/ | 30 |
| Staking dilution-adjusted return | /tools/staking-dilution-adjusted-return/ | 2.85714 % |
| Network transaction fee | /tools/network-transaction-fee/ | 1.26 |
| Concentrated-liquidity token 0 amount | /tools/cl-token-zero-amount/ | 166.66667 |
| Concentrated-liquidity token 1 amount | /tools/cl-token-one-amount/ | 1,000 |
| Concentrated-liquidity position value | /tools/cl-position-value/ | 1,666.66667 |
| Liquidity supported by token 0 | /tools/cl-liquidity-from-token-zero/ | 600 |
| Liquidity supported by token 1 | /tools/cl-liquidity-from-token-one/ | 1,000 |
| Liquidity from both token budgets | /tools/cl-balanced-liquidity/ | 600 |
| Concentrated-liquidity range width | /tools/cl-range-price-width/ | 800 % |
| Lending pool utilization | /tools/defi-borrow-utilization/ | 80 % |
| Lending supply APR | /tools/defi-supply-apr/ | 7.2 % |
| Kinked lending borrow APR | /tools/defi-kink-borrow-rate/ | 20 % |
| DeFi simple borrowing cost | /tools/defi-borrow-interest/ | 200 |
| Leveraged lending net carry | /tools/defi-net-carry/ | 400 |
| Collateral borrowing headroom | /tools/defi-borrow-headroom/ | 4,000 |
| Collateral withdrawable at target health | /tools/defi-collateral-withdrawable/ | 1,250 |
| Liquidation close-factor repayment | /tools/defi-liquidation-repayment/ | 5,000 |
| Liquidator collateral units | /tools/defi-liquidator-collateral/ | 52.5 |
| Health factor after collateral shock | /tools/defi-health-price-shock/ | 1.2 |
| Lending reserve revenue | /tools/defi-reserve-revenue/ | 10,000 |
| Constant-product post-swap spot | /tools/amm-post-swap-spot/ | 165.28926 |
| Swap minimum received | /tools/amm-minimum-received/ | 990 |
| Proportional pool token 1 deposit | /tools/amm-proportional-deposit-token-one/ | 2,000 |
| Proportional LP tokens minted | /tools/amm-lp-tokens-minted/ | 100 |
| LP token redemption value | /tools/amm-lp-redemption-value/ | 10,000 |
| Token fully diluted valuation | /tools/token-fully-diluted-value/ | 20,00,000 |
| Token circulating market capitalization | /tools/token-circulating-market-cap/ | 8,00,000 |
| Token unlock float increase | /tools/token-unlock-float-increase/ | 25 % |
| Linear token vesting released | /tools/token-vesting-released/ | 3,750 |
| Staking reward after commission | /tools/staking-validator-commission/ | 90 |
| Staking slashing loss | /tools/staking-slashing-loss/ | 50 |
| Bridge net received | /tools/bridge-net-received/ | 997 |
