# Change summary

## December 6, 2026 — 1,000-calculator target reached

- Added the final 150 routes in the same repository: thirty count-distribution, forty scheduled debt, twenty attribution, thirty insurance and thirty operating-budget outputs. No routes remain toward the requested target.
- Added bounded probability kernels and explicit scheduled debt cash flows; retained shared rendering, themes, sensitivities and offline integration. Model assumptions and invalid domains are stated in the app and separate functional/technical documents.
- Added independent Python fixtures for all 150 defaults and probability, repricing, attribution, reserve and treaty invariants. TypeScript, all 1,000 defaults, 9,216 numerical/domain checks and the production build passed.
- Production output: 1,000 calculator pages, 1,012 precache entries (3,748.15 KiB), app JavaScript 110.72 kB gzip and React vendor 68.96 kB gzip. Catalog and worker loading remain eager.
- Edge passed all 1,000 routes, 820 edit/reset cases and 100 paste groups, including invalid inputs and offline edits of new tools at 390/320px. Zero page errors. Final screenshot review prompted a skip-link clipping fix; the rebuilt app passed keyboard focus/navigation and layout checks at 1280/390/320px.
- Regenerated the inventory and updated pending work, assumptions and release blockers. Deployment remains deferred; no publication, DNS or registry changes were performed.

## December 6, 2026 — 850 calculators

- Added 100 tools: thirty severity, twenty regression diagnostics, thirty lease-finance and twenty execution calculations. 150 remain toward 1,000.
- Added forty regression paste groups and independent Python fixtures for every addition. Documented model conventions, undefined domains and pending capabilities.
- Passed TypeScript, production build, 850 defaults and 7,227 numerical/domain checks. Edge passed 850 routes, 670 edit/reset checks, 100 paste groups, mobile and offline checks with zero page errors.
- Build emits 862 precache entries (3,156.90 KiB), with zero source maps. Separate functional, technical, pending-work docs and inventory updated. Deployment deferred; no remote publishing or DNS changes.


## December 6, 2026 — 750 calculators

- Added 150 routes in the same repository: twenty curve outputs, twenty portfolio tools, thirty trade/working-capital tools, thirty valuation tools, thirty treasury tools and twenty terminal/structured outputs. Total is 750; 250 remain toward 1,000.
- Added three-asset covariance validation, minimum-variance and equal-risk solvers; supplied-parameter curve outputs; terminal lognormal, forward-start and quanto calculations. Assumptions and unsupported domains are visible in each tool.
- Added independent Python-generated fixtures for all 150 additions and curve, allocation, inventory and terminal-payoff invariants. TypeScript, production build, all 750 defaults and 6,032 numerical/domain checks passed.
- Split React into a reusable vendor chunk. Catalog loading remains eager. Production output has 750 tool pages, 762 precache entries (2,754.45 KiB), app JavaScript 95.28 kB gzip and vendor 68.96 kB gzip, with zero source maps.
- Edge passed all 750 static/hydrated routes, 570 edit/reset checks, sixty paste groups, invalid-input handling, search/filter, mobile layout and offline sequence/curve calculations with zero page errors. Three sequence layouts passed at 1280, 390 and 320px.
- Updated separate functional, technical and pending-work documents and regenerated the complete inventory. Deployment remains deferred; no remote publication, DNS or registry changes.


## December 6, 2026 — 600 calculators and sequence paste controls

- Added 150 calculators in the same repo: 50 six-value sequence tools, 80 standalone finance scenarios and twenty forward-option outputs. Catalog total is 600; 400 remain toward 1,000.
- Added paste controls for 60 input groups with count, syntax, finite-number and range validation. Reset clears pasted text; invalid input preserves the current calculation. Fixed long paste-button wrapping at narrow panel widths.
- Added independent Python-generated fixed fixtures for all 150 additions, consumed by the JavaScript test suite without a Python runtime dependency. Numerical checks cover statistical/cash-flow limits, forward pricing and Greeks, and parser behavior.
- Verification passed: TypeScript, production build, all 600 defaults and 4,551 numerical/parser/domain checks. Edge passed all 600 static/hydrated routes, 420 edit/reset checks, 60 paste/reset groups, malformed paste handling, search/filter, invalid-result handling and offline calculation, with zero uncaught page errors.
- Updated functional, technical and pending-work docs plus the generated inventory. Six-value limits, model conventions and arbitrary-length/date input backlog are explicit. Deployment remains deferred; no remote publishing, DNS or registry changes.
- Final production layout regression passed for all three sequence layouts at 1280, 390 and 320px after the button-wrap fix. Final build: 611 precache entries (2,195.67 KiB), main JavaScript 149.81 KiB gzip, zero source maps.

## December 6, 2026 — 150-route development batch

- Expanded the same repo from 300 to 450 calculators; 550 remain toward 1,000. Added 120 standalone DeFi, SaaS, capital-project and risk calculations, plus value/delta/gamma routes for ten European strategy families (30 outputs).
- Added concentrated-liquidity balances and inverse deposit capacity, lending curves, vesting, depreciation and project annuities with explicit domain and timing assumptions.
- Added expected-result fixtures for all new standalone tools and independent payoff quadrature/finite differences for strategy models. Existing BSM price approximation tolerance is documented.
- Verification passed: TypeScript, production build, all 450 defaults, 2,874 numerical/domain checks, all 450 static and hydrated pages, and 270 edit/reset checks covering this and the previous batch. Search/filter, invalid inputs, mobile and offline access passed with zero uncaught page errors.
- Production output: 461 precache entries (1,704.52 KiB), main JavaScript 137.12 KiB gzip, zero source maps. Functional, technical, pending-work docs and generated inventory updated. Deployment remains deferred; no remote publication, DNS or registry changes.

## December 6, 2026 — 120-calculator development batch

- Expanded the same repository from 180 to 300 calculators; 700 remain toward 1,000. Added corporate analysis, property finance, loan planning, fixed income, trading risk, FX execution and rates/credit calculations.
- Added a bounded repayment ledger, stable rate conversions and coupon-date yield-to-call calculation. Improved covariance input precision after browser editing tests exposed rounding.
- Added expected-result benchmarks for all 120 new definitions and independent loan/deposit cash-flow ledgers. Generated a complete implemented-tool inventory from the executable catalog.
- Verification passed: TypeScript, production build, all 300 defaults, 1,611 numerical/domain checks, all 300 static and hydrated routes, and edit/reset checks for all 120 new tools. Search, invalid inputs, mobile width and offline navigation passed with zero uncaught browser errors.
- Production output: 311 precache entries (1,239.11 KiB), main JavaScript approximately 125.51 KiB gzip, no source maps. Functional, technical and pending-work documents updated. Deployment remains deferred; no DNS, remote publication or registry mutation.

- Add the unified QuantDesk static finance app, six flagship desks, 50 calculator definitions, shared pricing core, offline PWA, and Pages mirror workflow.
- Expand the unified catalog from 50 to 80 tools and derive the workbench catalog count dynamically.
# December 6, 2026 — 100-calculator development batch

- Added 100 calculators across ten groups, taking the single-repo catalog from 80 to 180 (820 remaining).
- Added bracketed volatility/yield inversion, stable loan kernels, strategy payoffs and constant-product pool math; retained existing shared UI, static pages and PWA integration.
- Added invalid-result guidance and disabled result-card export for unsupported inputs.
- Added reproducible numerical and browser verification scripts and local opening instructions. Functional, technical and pending-work documents updated separately. Deployment deferred.
- Verification passed: TypeScript, production build, 180 finite default examples, 749 numerical/domain checks, 180 static pages and 100 hydrated new routes. Edge also passed filtering, invalid-input/reset, mobile overflow and offline deep-link checks with no uncaught page errors. PWA precaches 191 assets/pages (877 KiB).

