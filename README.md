# QuantDesk finance tools

QuantDesk is a single solo-chassis repository and a static browser application. The home page opens the flagship six-desk derivatives and rates workbench. The `/tools/` route is the shared finance catalog with 1,000 calculators across ten groups (catalog target reached).

```powershell
cd E:\Work\codex_ttm\quantdesk
npm.cmd ci
npm.cmd run dev
```

Keep that terminal running and open the local URL printed by Vite (normally http://localhost:5173/). Open `/tools/` for the calculator directory. Production canonical URL: https://finance.004044.xyz. Vercel mirror: https://finance.0040444.xyz after its DNS record is added. On later starts, dependency installation is unnecessary unless the lockfile changed.

Verification and a preview of the production build:

```powershell
npx.cmd tsc --noEmit
npm.cmd run test:catalog
npm.cmd run build
npm.cmd run preview
```

The preview command prints its own local URL (normally http://localhost:4173/). Stop either server with Ctrl+C. If a default port is occupied, use the URL actually printed in the terminal.

- [Functional guide](docs/functional.md)
- [Technical guide](docs/technical.md)
- [Scope, assumptions, blockers, and pending work](docs/status.md)
- [Implemented calculator inventory](docs/catalog-inventory.md)
- [Requested registry draft](docs/registry-entry.json)
