# Technical guide

## Eighth batch and catalog target

`countModels.ts` constructs combinatorial/recursive probability masses. Infinite-support families enumerate through 2,000; ranges cap Poisson means at 100 and negative-binomial successes at 20 with probability at least 10%. Probability mass must differ from one by no more than 1e-10 before normalization. Conditional tail mass must exceed 1e-14. `catalogCountModels.ts` exposes six outputs for five families. Quantiles are left-inverse integer CDF values; these are counts, not currency losses.

`scheduledBonds.ts` creates explicit principal/interest flows for four schedules, bounded to 360 payments. `catalogScheduledBonds.ts` exposes ten measures per schedule. Level payments use expm1/log1p and a zero-rate limit. Duration/convexity are analytic sums; signed DV01 is a full reprice. Yield inversion uses 100 bisection iterations over nominal yields from -50% to 100% and rejects unbracketed prices.

`catalogAttribution.ts`, `catalogInsurance.ts` and `catalogOperatingBudget.ts` supply 80 scenario calculators with explicit weights, timing, signs and conventions. No new runtime dependencies or remote services were introduced.

`scripts/generate-batch-eight-fixtures.py` generates all 150 defaults independently with Python combinatorial probabilities, cash-flow ledgers, a secant yield solve and explicit business examples. The JavaScript suite reads JSON without Python and requires exact fixture coverage. Checks cover count decomposition, yield repricing, finite-difference duration/convexity, zero-rate schedules, Brinson reconciliation, reserve decomposition, treaty conservation and invalid domains. New fixtures use relative/absolute 1e-7 comparison; derivative comparisons have per-check tolerances.

The browser suite adds invalid-population rejection/reset and offline indexed-bond and negative-binomial edits at 390 and 320px. It checks 1,000 routes, 820 edit/reset cases and 100 paste groups. Catalog and worker bundles remain eager; arbitrary-length inputs, calibration and independent professional validation remain pending.

Reference conventions: [R distribution documentation](https://www.stat.ethz.ch/R-manual/R-devel/library/stats/help/distribution.html), [CFA Institute performance attribution](https://www.cfainstitute.org/sites/default/files/-/media/documents/book/rf-lit-review/2019/rflr-performance-attribution.pdf), and [CAS reserving overview](https://www.casact.org/abstract/introduction-ratemaking-and-loss-reserving-property-and-casualty-insurance).

## One static application

React, strict TypeScript, Vite and solo-chassis provide the workbench, directory, five themes, app footer, support dialog, tracking, and PWA. Desktop uses a three-pane workbench and mobile stacks the panels. Models, options and scenarios are deterministic local inputs. Only network directory and analytics interactions use external requests.

- `src/lib/models.ts` is the shared math core for options, curves, swaps, and Europeans.
- `src/lib/lattice.ts` builds the Bermudan tree and prices co-terminal Europeans on it.
- `src/lib/deskData.ts` maps pricing results into charts and metrics for the six desks.
- `src/lib/catalog.ts` defines the shared calculator schema and merges 1,000 entries from the original definitions and standalone expansion, sequence and model-family modules. Each entry supplies typed inputs, calculation, formula, category, and explanatory metadata. Add related tools in the same category to extend its local network.
- `src/components/Catalog.tsx` renders all calculator routes through one component. The Asian Monte Carlo calculator evaluates 10,000 antithetic paths with 24 fixings, a seeded generator, a Float64Array buffer, and a Web Worker. Other initial catalog calculators use closed forms or a bounded tree.
- `build/catalogPages.ts` generates independent, crawlable HTML for the library and each calculator before the service-worker precache build. The static HTML includes formula, worked example, sensitivity, and related tools. No per-tool app or deployment is required.

## Conventions and numerical assumptions

Flat option funding and dividend yields are annualized and continuously compounded. Equities use BSM and a CRR-style lattice. At extreme carry that falls outside the bounded CRR tree’s no-arbitrage interval, the lattice recenters its jumps with equal probabilities to preserve the risk-neutral forward.

Log-linear curves interpolate continuously compounded log discount factors between supplied zero nodes. Nelson–Siegel fits three coefficients by least squares across a small decay grid. Inputs are zero rates, rather than raw deposit or swap quotes. IRS and XCCY use semiannual schedules with fractional accrual at the end. Each XCCY currency uses the same curve for its own forecasting and discounting, and both principal exchanges are included. This is a teaching model for dual-currency valuation, without CSA-specific multi-curve calibration.

DV01 is the signed PV change for an upward 1 bp rate bump. PVBP is the positive discounted annuity scale. Bachelier accepts negative rates, while Black-76 requires positive forward and strike. The quarterly Hull–White trinomial fits the input zero discount factors through a time-dependent short-rate shift. It matches conditional OU mean and variance, uses tree-consistent zero coupons for the underlying swap, and discounts optimal exercise backward.

[QuantLib Hull–White implementation](https://github.com/lballabio/QuantLib/blob/master/ql/models/shortrate/onefactormodels/hullwhite.cpp) · [Federal Reserve discussion of Nelson–Siegel and Svensson curves](https://www.federalreserve.gov/pubs/feds/2008/200805/200805pap.pdf)

## Production builds

Run `npm ci`, `npx tsc --noEmit`, and `npm run build`. The build emits `dist/` with no sourcemaps. Use Node 22.12+ in the 22.x line or Node 24+. Cloudflare Pages uses root base path and the `dist/` output. The manual GitHub Pages workflow builds either at the repository path or at the root when its custom-domain input is selected. Configure custom DNS and HTTPS in the chosen provider before publishing the registry entry.

The production canonical origin is `https://finance.004044.xyz` on a Cloudflare static-assets Worker. `https://finance.0040444.xyz` is the Vercel mirror. The Worker custom domain is live; Vercel requires `A finance 76.76.21.21` in the `0040444.xyz` Cloudflare zone before its custom domain becomes reachable.

[Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) · [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

All compiled browser JavaScript and optional future WASM are public client assets. Treat frontend-only execution as an architectural choice and keep proprietary logic and credential-bearing integrations out of the client bundle.

## Catalog expansion

The additional 30 tool definitions live in src/lib/catalogExpansion.ts and use the existing Tool schema. The directory, worker dispatch and static HTML generator consume the merged catalog. The home-page catalog count now derives from that catalog.

Earlier regression checks covered compounding/discounting inversion, zero-interest limits, correlation extremes and beta inversion. The current catalog has 1,000 unique slugs and finite default results.

## Second expansion and reproducible checks

`src/lib/catalogBatchTwo.ts` adds 100 definitions (ten per category) to the existing catalog. `src/lib/financeKernels.ts` contains bracketed monotone bisection, coupon-date bond pricing, stable annuity/payment/balance formulas, payoff functions and a constant-product swap kernel. All definitions use the existing numeric-field schema and automatically receive a directory entry, prerendered HTML, interactive sensitivities and offline caching.

Bisection runs at most 100 iterations and rejects an unbracketed root. Implied volatility brackets 0–500%, handles the zero-volatility lower bound explicitly, and checks the discounted no-arbitrage price bounds. The BSM normal-CDF approximation sets the practical inversion accuracy. Bond yield brackets nominal annual yields from −50% to 500%; frequency is supplied explicitly. Loan kernels use `log1p`/`expm1` and an exact zero-rate branch. Cross-field invalid domains return `NaN`, which the UI displays as an undefined result. No live market, tax or chain parameters are fetched.

Run `npm run test:catalog` for all 1,000 defaults, unique slugs, field metadata, field endpoints for batches two through eight, and numerical invariants. The current suite performs 9,216 explicit numerical/parser/domain checks in addition to catalog-wide metadata/default checks. It retains BSM inversion and Greek benchmarks, payoff identities and caps, bond yields, loan accounting, invalid domains, CDS units, and pool quote inversion.

Run `npm run typecheck` and `npm run build` for static checks and production output. The current root build has 1,000 calculator pages, 1,012 precache entries (3,748.15 KiB total), a 110.72 kB gzip app chunk and 68.96 kB gzip React vendor chunk, and no source maps. Counts and sizes should be remeasured after future expansions.

`scripts/verify-browser.mjs` uses an independently installed Playwright module and Edge. Start a production preview, set `PLAYWRIGHT_MODULE` to that module path if it is not resolvable normally, optionally set `PREVIEW_ORIGIN` (default `http://127.0.0.1:4186`), then run `node scripts/verify-browser.mjs`. This checks all 1,000 static pages and hydrated routes (including worker results), edits/resets all 820 calculators added in batches three through eight, checks search/filter and invalid-input feedback, and tests a 390px viewport and an offline new-tool deep link. `SMOKE_SCREENSHOT` optionally saves the final mobile page. Playwright is not a runtime application dependency.

Reference conventions: [OIC strategy definitions](https://www.optionseducation.org/strategies/all-strategies-en), [Canadian Department of Finance bond-yield conventions](https://www.canada.ca/en/department-finance/programs/financial-sector-policy/securities/securities-technical-guide/determining-bond-treasury-bill-prices-yields.html), [Uniswap v2 whitepaper](https://app.uniswap.org/whitepaper.pdf). The calculators state simplified assumptions individually and do not claim full market settlement or protocol implementations.

## Third batch implementation

`src/lib/catalogBatchThree.ts` adds 120 definitions. Its monthly extra-payment ledger is bounded to the supplied term (maximum 1,200 iterations), avoiding unstable subtraction of large exponential balances. Rate conversions use `log1p`/`expm1`; growing-annuity calculations handle equal growth and discount rates explicitly. Coupon-date yield to call reuses the existing bracketed bond kernel, adjusting coupon cash flows independently from redemption value.

`scripts/batch-three-benchmarks.mjs` supplies an expected default for every new slug. Coverage must match the entire batch exactly. Independent cash-flow ledgers check loan acceleration, growing deposits and overnight compounding; additional checks cover rate-conversion round trips, payoff boundary conditions, negative/infeasible scenarios, credit endpoints and portfolio contribution limits. Benchmark figures check the stated simplified models; they do not establish production trading-model certification.

Run `npm run docs:catalog` to regenerate `docs/catalog-inventory.md` directly from the executable definitions and worked examples. Counts in the app remain derived from the same registry.

Additional reference conventions: [Damodaran financial measures and ratios](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/definitions.html), [FCFE and reinvestment](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/littlebook/cashflows.htm), and [CME cash-dividend futures fair value](https://www.cmegroup.com/trading/equity-index/fairvalue.html). The individual descriptions identify chosen numerator, denominator, timing and quote conventions where definitions vary.

## Fourth batch implementation

`src/lib/catalogBatchFour.ts` adds 120 standalone calculations. The concentrated-liquidity kernel clamps square-root price to the specified bounds before deriving token balances. Its inverse deposit calculations require an interior price. Lending utilization and depreciation calculations reject impossible denominators, ranges, periods and supply constraints. Project calculations reuse stable annuity expressions with an explicit zero-rate limit.

`src/lib/catalogStrategyModels.ts` defines ten European option-leg structures and creates separate value/delta/gamma routes for each (30 routes total). These outputs are sums of signed BSM leg outputs, not cosmetic currency variants. All leg strikes are validated individually. This avoids duplicating pricing logic while preserving each calculator's displayed leg construction and assumptions.

`scripts/batch-four-benchmarks.mjs` supplies fixed benchmarks for all 120 standalone calculations. It independently defines terminal strategy payoffs and integrates discounted lognormal outcomes using Simpson quadrature, split at payoff kinks. Finite differences of these independent integrals validate delta and gamma. The strategy fixtures allow 0.0001 absolute currency error in value and 0.00002 Greek error at spot 100; the price allowance accounts for the existing BSM normal-CDF approximation. This tolerance is for these fixtures, not a global error guarantee across all inputs.

Additional invariants cover concentrated-liquidity boundary balances and budget inversion, kink continuity, vesting cliffs, depreciation conservation, zero-rate project NPV, tax-loss credits, insurance caps, and probability endpoints. The browser runner reports progress every 50 routes and retains reversed-liquidity-range and invalid-strike checks. Offline/mobile verification covers a fifth-batch return-series tool and a sixth-batch Svensson curve tool.

Reference conventions: [Uniswap v3 whitepaper](https://app.uniswap.org/whitepaper-v3.pdf), [Uniswap concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity), and [OIC strategy descriptions](https://www.optionseducation.org/strategies/all-strategies-en). Protocol integer arithmetic, tick rounding, real-world settlement and professional model certification remain outside these simplified models.

## Fifth batch and sequence input

`src/lib/catalogSeries.ts` defines 50 fixed-sequence tools over `seriesKernels.ts`: 30 six-month return statistics, ten paired six-month statistics, and ten six-date cash-flow calculations. The existing flat numeric field representation is preserved, so prerendering, workers, sensitivity sampling and metadata remain compatible. `Tool.pasteGroups` optionally describes a label, starting field index and six-field length. No calculation accepts arbitrary-sized vectors yet.

`src/lib/vectorInput.ts` parses a bounded 5,000-character string into exactly the group's field count, rejects nondecimal/nonfinite and out-of-range values, and rounds valid values to declared steps. Parsing is pure; the UI updates the entire group only after validation succeeds. No browser clipboard permission or file upload is used. Paste state is local to the calculator and Reset clears it. Textareas use the existing theme colors.

`src/lib/catalogBatchFive.ts` adds 80 standalone option-position, fee/tax, household/loan and bond-mechanics tools. `src/lib/catalogForwardModels.ts` adds twenty output routes for Black-76 and Bachelier forward-option models. Shared gamma/vega are emitted once per model; side-specific value/delta/theta/rho are separate. Normal prices are floored at zero against tiny CDF approximation errors. Greek conventions explicitly hold the forward fixed.

`scripts/generate-batch-five-fixtures.py` independently generates all 150 new default fixtures with Python standard-library `statistics`, `math.erf`, cash-flow sums and a separate root search. The generated `batch-five-fixtures.json` is read by the normal JavaScript regression suite, which does not require Python. Regenerate only when intentionally changing benchmark inputs or conventions. Forward-model fixture tolerance is 0.00002 absolute at the supplied default scales to accommodate the existing normal-CDF approximation; other fixtures use the standard relative/absolute 1e-7 comparison.

The expanded tests cover parser round trips for all 60 paste groups, malformed/count/range rejection, degenerate sample statistics, full-loss drawdowns, benchmark identity, negative IRR, unrecovered payback, forward parity and finite-difference Greek relationships. The browser suite applies and resets each of the 60 paste groups, checks rejected inputs preserve current values, confirms constant-sample undefined handling, and performs a pasted calculation offline on a 390px viewport.

`scripts/verify-sequence-layout.mjs` uses the same Playwright and preview environment variables to verify the single-return, paired-return and cash-flow layouts at 1280, 390 and 320px. It checks both page overflow and paste-button containment within the panel. Paste buttons override the general no-wrap button style so long cash-flow labels fit narrow panels. `LAYOUT_SCREENSHOT` optionally saves the final cash-flow page.

Reference conventions: [NIST skewness and kurtosis](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35b.htm), [Penn State sample variance/deviation](https://online.stat.psu.edu/stat200/Lesson02), and [QuantLib forward-option formula implementation](https://github.com/lballabio/QuantLib/blob/master/ql/pricingengines/blackformula.cpp). Sample size limits and chosen empirical-tail conventions remain visible in the app.


## Sixth batch: curves, portfolios and business scenarios

`catalogCurveModels.ts` adds twenty outputs for five supplied-parameter curves. Stable loading functions use `expm1`. Instantaneous forwards are analytic derivatives of maturity times the zero rate. Annual par coupons discount each whole-year payment explicitly. These functions do not calibrate quotes or enforce economically plausible curve shapes. See the [Federal Reserve nominal yield-curve methodology](https://www.federalreserve.gov/data/nominal-yield-curve.htm).

`portfolioThree.ts` constructs covariance matrices from percentage volatilities and three pair correlations. It requires positive volatilities and correlation determinant greater than 1e-10. Minimum variance uses pivoted elimination of the three-by-three system and normalized inverse-covariance weights; short weights are allowed. Risk parity uses positive coordinate descent, at most 1,000 iterations and a 1e-11 maximum-coordinate-change convergence threshold, followed by normalization. Singular systems or nonconvergence return undefined. `catalogPortfolioThree.ts` exposes twenty portfolio/risk outputs. Weight tables and constrained optimization are not implemented.

`catalogBatchSix.ts` contains ninety trade, equity-valuation and treasury definitions. `catalogTerminalModels.ts` contains twenty lognormal terminal, forward-start and quanto outputs. Forward-start values use the start-date prepaid spot and a normalized remaining-tenor BSM claim. Quanto uses domestic-per-foreign FX and drift rf - q - correlation * assetVol * fxVol. Conditional terminal means reject conditioning probabilities below 1e-14. Probability outputs use the pricing measure. The power-payoff input range is bounded to avoid exponential overflow.

`scripts/generate-batch-six-fixtures.py` independently generates 150 default fixtures with standard-library Python, including `math.erf`, finite-difference curve forwards and analytic diagonal-covariance allocations. Normal regression runs consume `batch-six-fixtures.json` without Python. Nonterminal fixtures use relative/absolute 1e-7 comparisons; the twenty terminal fixtures allow 1e-4 absolute error at their benchmark scales because the existing BSM CDF is approximate. This is not a global precision guarantee.

Additional invariants check curve forward derivatives, par repricing, flat/nested shape limits, allocation normalization, minimum-variance optimality, equal risk contributions for correlated examples, invalid covariance matrices, EOQ optimality, forward-start parity, power-payoff identities and quanto correlation direction.

The browser runner uses four independent pages to cover every route, with isolated form state and aggregate page-error reporting. It retains sixty paste/reset checks and adds invalid-correlation rejection/reset plus an offline Svensson calculation. The build separates React/React DOM/scheduler into a reusable vendor chunk. The catalog still loads eagerly; family-level lazy loading and selective offline caching remain future work. The PWA precaches both app and vendor chunks.


## Seventh batch implementation

`severityModels.ts` and `catalogSeverity.ts` implement five severity families with six outputs each. Lognormal quantiles use 80 bisection steps over normal z in [-9,9]; probability fields are bounded to 0.01–99.99%. The existing approximate normal CDF sets tail precision. `regressionDiagnostics.ts` and `catalogRegression.ts` use OLS with four residual degrees of freedom and forty additional paste groups. Degenerate predictors and undefined diagnostic denominators return NaN.

`catalogAssetFinance.ts` uses stable annuity factors and an explicit bounded monthly escalation loop. `catalogExecution.ts` implements supplied-fill and fee arithmetic with order-size and depth validation. `generate-batch-seven-fixtures.py` independently uses Python statistics, normal quantiles and cash-flow sums for all 100 defaults. Lognormal fixture tolerance is 2e-6 relative; other new fixtures use 1e-7. The full suite now passes 7,227 numerical/domain checks.

References: [loss distributions](https://openacttexts.github.io/LDAVer2/ChapSummaryDistributions.html), [NIST regression diagnostics](https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/regrdiag.htm), [Federal Reserve money-factor convention](https://www.federalreserve.gov/pubs/leasing/resource/consider/ongoing_info6.htm). Historical batch sections retain their original checks; current results are recorded in status.md.


`verify-final-layout.mjs` checks skip-link clipping, first-Tab focus, workspace navigation and responsive width at 1280, 390 and 320px. The link is clipped until focused, avoiding off-screen fixed-position content appearing in full-page screenshots. This targeted check and a production rebuild followed the full 1,000-route suite after the final CSS-only fix.
