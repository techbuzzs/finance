# Finance Workbench — User Manual

Live application: https://finance.004044.xyz/

Tool directory: https://finance.004044.xyz/tools/

## What this app does

Finance Workbench is a browser-based collection of 1,000 finance, pricing, risk, statistics, valuation, insurance, and portfolio calculators. Calculations run in the browser; no account is required.

## Finding a tool

1. Open the [tool directory](https://finance.004044.xyz/tools/).
2. Start with a visual category tile, such as Options, Rates, Portfolio Risk, or Statistics.
3. Choose a second-level focus area, such as Pricing & Greeks, Bonds & Curves, or Statistics & Models.
4. Select an individual calculator card.
5. To bypass the hierarchy, use the search field. Search by a name, concept, group, or phrase such as `bond duration`, `FX`, or `risk parity`.

Use the browser Back button to return from a calculator to its category or subcategory.

## Using a calculator

1. Review the short description and formula panel.
2. Enter values in the Inputs panel.
3. Press Enter or leave a field to apply a value.
4. Read the calculated result at the top of the visual work area.
5. Change the Sensitivity input to see how the result changes.
6. Inspect the sensitivity chart and expand the Sensitivity table when exact values are needed.
7. Use Reset to restore the worked example.
8. Use Share Pricing Card to download a visual PNG summary when supported.

Some tools accept pasted vectors or histories. Paste the requested number of values in the displayed order, separated by commas, spaces, or new lines, then choose Apply.

## Useful links

- [Finance Workbench](https://finance.004044.xyz/)
- [Browse all tools](https://finance.004044.xyz/tools/)
- [Investopedia financial glossary](https://www.investopedia.com/financial-term-dictionary-4769738)
- [About](https://finance.004044.xyz/about/)
- [Contact](https://finance.004044.xyz/contact/)
- [Support](https://finance.004044.xyz/support/)
- [Buy Me a Coffee](https://buymeacoffee.com/tilak1)

## Suggested test walkthrough

### Directory test

- Open `/tools/` and confirm the first screen shows category tiles, not 1,000 calculators.
- Select a category and confirm that subcategory tiles appear.
- Select a subcategory and confirm that calculator cards appear.
- Search for `option delta` and confirm the matching tool appears directly.
- Clear the search and use the browser Back button.

### Calculator test

- Open European Call.
- Change the spot price and press Enter.
- Confirm the result and sensitivity chart update.
- Change the sensitivity input.
- Expand the sensitivity table.
- Press Reset and confirm the worked example returns.
- Use Share Pricing Card and confirm a PNG downloads.

### Responsive test

- Test at desktop width around 1280px.
- Test at mobile width around 390px.
- Confirm category tiles remain readable and horizontal controls do not overflow.
- Confirm calculator inputs and buttons remain reachable without sideways scrolling.

### Glossary and support test

- Open the Glossary link and confirm it opens Investopedia in a new tab.
- Open About, Contact, Support, and Buy Me a Coffee from the footer.

## Notes

Results are educational scenario calculations and should be independently validated before use in trading, investment, tax, accounting, insurance, or regulatory decisions. The app does not provide live market data or investment advice.

