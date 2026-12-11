# Implementation and release status

## Implemented

- One local Git repository with a static site, a six-desk QuantDesk workbench, and 1,000 catalog calculators across ten groups.
- Shared pricing functions, interactive charts, draggable curves, rates, volatility and spot stresses, model guides, PNG pricing cards, and JSON deal portability.
- Log-linear and Nelson–Siegel curves, FX carry and FX options, BSM and equity lattice options, IRS and XCCY, Black-76 and Bachelier Europeans, and a Hull–White Bermudan lattice.
- Static calculator deep links, pre-rendered formulas and worked examples, sensitivity tables, sibling links, offline caching, solo-chassis integration, and a manual GitHub Pages workflow.

## Assumptions

- The single repository is named `quantdesk` locally. QuantDesk remains its home experience. The calculator library lives under `/tools/`.
- `finance.004044.xyz` is the canonical Cloudflare static-hosted URL. `finance.0040444.xyz` is the Vercel mirror. The repo/project name remains `quantdesk` internally.
- Catalog growth starts with meaningful independent calculators. The current 1,000 cover all ten groups and do not use ticker, currency or display-only duplicates to inflate the count.
- Fee, tax and margin tools require user-supplied parameters. Live broker schedules, statutory lookups, market feeds and professional pricing validation are outside this baseline.
- The requested Capacitor ID is recorded. Native deployment needs a valid Android identifier because a Java package segment cannot begin with a digit.

## Verified

- Dependency installation, TypeScript, and the production build passed. The build emitted 1,000 calculator pages plus the directory, a valid PWA manifest, and zero source maps.
- Numerical checks passed for option parity, par swap PV, balanced zero-basis XCCY, negative-rate Bachelier, and Hull–White curve fit and exercise-value invariants. All 1,000 default cases returned finite results.
- Headless Edge verified six desk switches, draggable curve nodes, stress tests, the Bermudan node readout, PNG export, saved deals, JSON round trips, five themes, mobile width, an Asian worker calculation, and an offline calculator deep link. No uncaught page errors were detected.
- The GitHub Pages repository-base build generated correctly prefixed assets and calculator links.

## Pending

- The 1,000-route catalog target is complete. Specialized kernels such as SABR/SVI, multi-curve market quote calibration, and correlation/PDE engines are also pending.
- Cloudflare Worker deployment is live at `https://finance.004044.xyz` (version `ea52c5ba-962c-4874-9a65-d8342464e74d`) and returns HTTP 200. Vercel project `quantdesk` is deployed and `finance.0040444.xyz` is attached, but that hostname remains DNS-pending until Cloudflare adds `A finance 76.76.21.21` in the `0040444.xyz` zone.
- The source repository is now public at [techbuzzs/finance](https://github.com/techbuzzs/finance), with `main` pushed and tracking `origin/main`. The internal Vercel project remains `quantdesk`; its public product name is Finance Workbench.
- The solo-chassis footer now points More free tools and Random app through `https://apps.004044.xyz`; Buy Me a Coffee defaults to `https://buymeacoffee.com/tilak1`. About, Contact and Support pages are included locally and can be overridden per clone with `VITE_ABOUT_URL`, `VITE_CONTACT_URL`, `VITE_SUPPORT_URL` and `VITE_BUYMEACOFFEE_URL`.
- ID `11` appears in the available local hub registry and in the earlier Option Lab brief. Resolve the actual target registry ID before publication. The [requested JSON](registry-entry.json) records the supplied shape and live status for use after verification.

## Current development increment

Added 150 routes on December 6, 2026, reaching 1,000: thirty count-distribution outputs, forty scheduled debt outputs, twenty attribution tools, thirty insurance tools and thirty operating-budget tools. These are usable output routes, not 1,000 unrelated model families. The generated inventory lists every route.

### This increment's verification

- TypeScript, all 1,000 defaults and 9,216 numerical/domain checks passed. Independent Python fixtures cover all 150 additions.
- Production build passed: 1,000 calculator pages, 1,012 precache entries (3,748.15 KiB); app chunk 110.72 kB gzip and React vendor 68.96 kB gzip.
- Edge passed all 1,000 static/hydrated routes, 820 edit/reset cases and 100 paste/reset groups. Search/filter, invalid population and other domain checks, malformed-paste preservation, mobile layout and offline calculations passed with zero page errors. New indexed-bond and negative-binomial tools were edited offline at 390 and 320px. The six-desk interaction suite was not repeated.
- Screenshot inspection led to explicitly clipping the skip link until keyboard focus. After that CSS-only change, the final production build and dedicated keyboard/navigation/layout checks at 1280, 390 and 320px passed. The final mobile screenshot was inspected; zero production source maps remain.

### Next app-development work

- No calculators remain toward the 1,000-route target. Future additions should address new use cases with independent numerical checks.
- Extend the new fixed six-value paste controls to arbitrary-length histories, CSV/date parsing, irregular-date XIRR and larger covariance matrices. Current historical statistics explicitly use only six monthly observations; robust risk estimation and missing-data policies remain pending.
- Expand calibration, exotic pricing and constrained portfolio optimization kernels with suitable validation references. Add allocation weight tables/export and constraint editing; current three-asset tools report metrics from unconstrained minimum variance or long-only risk parity.
- Improve per-tool inline field-specific validation beyond the current model descriptions and shared undefined-result guidance.
- Reassess directory rendering, category bundles and offline cache selection now that the catalog has reached 1,000.
- Extend benchmark fixtures to the earliest tools and add independent reference datasets for specialized models. Current route/default checks cover the entire catalog, while explicit numeric fixtures and invariants have varying depth by batch.
- The new models are scenario calculators. Independent professional model validation, actual settlement calendars, tax-law tables and live protocol data remain pending.
- Extend concentrated-liquidity scenarios to exact protocol tick/decimal arithmetic and earned fees; expand option-strategy models to expiry-specific smiles and American exercise where appropriate.

### Blockers and deployment

There is no blocker to local app development. Cloudflare Pages project creation was blocked by the account project limit, so the static-assets Worker path was used successfully. Cloudflare returns HTTP 200. Vercel custom-domain DNS is the remaining release action: add `A finance 76.76.21.21` to the `0040444.xyz` Cloudflare zone, then run `vercel domains verify finance.0040444.xyz`. No nameserver change is required.

### Review polish pass — December 11, 2026

- Theme-aware category tiles now remain readable in Terminal Dark and Midnight Indigo.
- About, Contact, Support, and Coffee pages always include a workbench return action; unconfigured clone links no longer show a raw placeholder for About.
- Chart axes use consistent international compact formatting; small monetary results retain useful precision.
- FX model notes and preset labels follow the active pair and Call/Put mode; equity CRR labels are capitalized.
- Added combined custom rate, volatility, and spot shocks, assumptions/glossary disclosure, and a Copy deal link permalink.
- Share Pricing Card already reports download success/failure through the workbench status region.
