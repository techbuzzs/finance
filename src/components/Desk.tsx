import { tools } from "../lib/catalog";
import { useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ArrowDownToLine, BookmarkPlus, CircleHelp, FlaskConical, SlidersHorizontal, Zap } from "lucide-react";
import { analyze, money, n } from "../lib/deskData";
import { desks, deskNames, fxPairs, notes, numberFields, presets } from "../lib/deskConfig";
import type { Deal, Desk as DeskId, NumberField, Pair } from "../lib/deskConfig";
import { maturityLabels } from "../lib/models";
import { playTone } from "../lib/sound";
import { trackEvent } from "../lib/track";
import { pricingCard } from "../lib/card";
import { Plot } from "./Plot";

export const baseUrl = import.meta.env.BASE_URL;
export type Saved = { name: string; desk: DeskId; deal: Deal };
type Props = { desk: DeskId; deal: Deal; selected: (desk: DeskId) => void; change: (deal: Deal) => void; save: (name: string) => void; saved: Saved[]; load: (saved: Saved) => void; discard: (index: number) => void };

const instruments = {
  fx: ["spot", "strike", "vol", "expiry", "domestic", "foreign", "rr", "bf"],
  equity: ["spot", "strike", "vol", "expiry", "domestic", "foreign"],
  irs: ["notional", "fixed", "tenor"],
  xccy: ["notional", "spot", "initialFx", "basis", "tenor"],
  swaption: ["notional", "fixed", "expiry", "tenor"],
  bermudan: ["notional", "fixed", "expiry", "tenor", "meanReversion", "hwVol"],
} as const satisfies Record<DeskId, readonly NumberField[]>;

const labels: Record<NumberField, string> = {
  spot: "Spot", strike: "Strike", vol: "Implied volatility %", expiry: "Expiry years",
  domestic: "Domestic rate %", foreign: "Foreign rate %", rr: "25Δ risk reversal pts", bf: "25Δ butterfly pts",
  tenor: "Swap tenor years", fixed: "Fixed strike %", notional: "Notional", basis: "Basis bps",
  normalVol: "Normal vol bp / √year", meanReversion: "Mean reversion / year", hwVol: "Short-rate vol pts / √year", initialFx:"Locked FX",
};
type Shock = { field: "rate" | "vol" | "spot"; amount: number; label: string };

function applyShock(desk: DeskId, d: Deal, { field, amount }: Shock): Deal | null {
  if (field === "rate") return desk === "fx" || desk === "equity"
    ? { ...d, domestic: d.domestic + amount }
    : { ...d, curve: d.curve.map((value) => (value + amount)),
      foreignCurve: desk === "xccy" ? d.foreignCurve.map((value) => (value + amount)) : d.foreignCurve };
  if (field === "spot") return { ...d, spot: d.spot * (1 + amount) };
  if (desk === "bermudan") return { ...d, hwVol: d.hwVol * (1 + amount) };
  if (desk === "swaption" && d.model === "normal") return { ...d, normalVol: d.normalVol * (1 + amount) };
  const vol = d.vol + amount * 100; return vol > 0 ? { ...d, vol } : null;
}

function StepInput({ title, value, min, max, step, change, rangeMin = min, rangeMax = max }:
  { title: string; value: number; min: number; max: number; step: number; change: (value: number) => void; rangeMin?: number; rangeMax?: number }) {
  return <div className="step-input">
    <label><span>{title}</span><input aria-label={title} type="number" key={value} defaultValue={Number(value.toFixed(5))}
      min={min} max={max} step={step} onBlur={(event) => {
        const next = event.currentTarget.valueAsNumber;
        if (Number.isFinite(next)) {
          const bounded = Math.max(min, Math.min(max, next));
          change(bounded);
          event.currentTarget.value = String(bounded);
        } else event.currentTarget.value = String(value);
      }} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} /></label>
    <input type="range" aria-label={"Adjust " + title} min={Math.min(value, rangeMin)} max={Math.max(value, rangeMax)} step={step}
      value={value} onChange={(event) => change(+event.currentTarget.value)} />
  </div>;
}

function Select({ title, value, onChange, children }: { title: string; value: string; onChange: (value: string) => void; children: ReactNode }) {
  return <label className="deck-select"><span>{title}</span><select aria-label={title} value={value} onChange={(event) => onChange(event.currentTarget.value)}>{children}</select></label>;
}

export function Desk({ desk, deal, selected, change, save, saved, load, discard }: Props) {
  const [notice, setNotice] = useState("");
  const [shockResult, setShockResult] = useState<{ name: string; base: number | null; shocked: number | null }>();
  const [node, setNode] = useState<{ time: number; rate: number }>();
  const [scrub, setScrub] = useState<number | null>(null);
  const [dealName, setDealName] = useState("");
  const [customRate, setCustomRate] = useState(0);
  const [customVol, setCustomVol] = useState(0);
  const [customSpot, setCustomSpot] = useState(0);
  const [copied, setCopied] = useState(false);
  const plots = useRef<HTMLDivElement>(null);
  const lastDrag = useRef(0);
  const output = useMemo(() => analyze(desk, deal), [desk, deal]);
  const currency = desk === "fx" ? fxPairs[deal.pair].quote : desk === "xccy" ? "USD" : deal.currency;
  const primary = output.summary === null ? "Unavailable" : money(output.summary, currency);
  const explanation = { ...notes[desk],
    preset: desk === "fx" ? `${deal.pair} ${fxPairs[deal.pair].spot.toFixed(deal.pair === "USD/JPY" ? 2 : 2)}` : notes[desk].preset,
    formula: desk === "fx" ? (deal.side === 1 ? notes.fx.formula : notes.fx.formula.replace(/C =/g, "P =").replace(/d₁/g, "−d₁").replace(/d₂/g, "−d₂")) : notes[desk].formula,
  };
  const inspected = node && output.nodes?.reduce((best, row) => {
    const distance = (item: typeof row) => Math.abs(item.time - node.time) * 2 + Math.abs(item.rate * 100 - node.rate) * .3;
    return distance(row) < distance(best) ? row : best;
  });
  const numericFields: readonly NumberField[] = desk === "swaption"
    ? [...instruments.swaption, deal.model === "black" ? "vol" : "normalVol"] : instruments[desk];
  const isRates = desk !== "fx" && desk !== "equity";
  const hasSpot = !isRates || desk === "xccy";
  const hasVol = desk !== "irs" && desk !== "xccy";
  const shocks: Shock[] = [
    { field: "rate", amount: -1, label: "Rates −100 bp" }, { field: "rate", amount: 1, label: "Rates +100 bp" },
    ...(hasVol ? ([-1, 1] as const).map((direction): Shock => ({ field: "vol", amount: direction * .05, label: "Vol " + (direction < 0 ? "−" : "+") + "5" + (desk === "bermudan" || (desk === "swaption" && deal.model === "normal") ? "%" : " pts") })) : []),
    ...(hasSpot ? ([-1, 1] as const).map((direction): Shock => ({ field: "spot", amount: direction * .10, label: "Spot " + (direction < 0 ? "−" : "+") + "10%" })) : []),
  ];

  function update(next: Deal) {
    setShockResult(undefined);
    change(next);
  }

  function curveChange(key: "curve" | "foreignCurve", index: number, rate: number) {
    update({ ...deal, [key]: deal[key].map((value, i) => i === index ? rate : value) });
    if (performance.now() - lastDrag.current > 500) {
      lastDrag.current = performance.now();
      playTone("click");
      trackEvent("activate");
    }
  }

  async function share() {
    if (!plots.current) return;
    try {
      await pricingCard(plots.current, explanation.heading, primary, output.metrics);
      setNotice("Pricing card downloaded.");
      trackEvent("share");
    } catch { setNotice("The pricing card could not be exported."); }
  }

  async function copyPermalink() {
    const payload = encodeURIComponent(btoa(JSON.stringify({ version: 1, desk, deals: { [desk]: deal }, saved: [] })));
    const url = `${window.location.origin}${baseUrl}?deal=${payload}`;
    try { await navigator.clipboard.writeText(url); setCopied(true); setNotice("Deal link copied to clipboard."); window.setTimeout(() => setCopied(false), 2200); }
    catch { setNotice("Copy failed. The deal link is available in the address bar after opening it."); }
  }

  function numberInput(field: NumberField) {
    const [min, max] = numberFields[field];
    const value = deal[field];
    const smallFX = (desk === "fx" || desk === "xccy") && value < 10;
    const step = field === "notional" ? 1000 : field === "expiry" || field === "tenor" ? .25 : field === "meanReversion" ? .005 :
      field === "spot" || field === "strike" || field === "initialFx" ? smallFX ? .001 : desk === "equity" ? 10 : .01 : .01;
    const title = field === "fixed" && desk === "irs" ? "Fixed coupon %" : field === "expiry" && desk === "bermudan" ? "First exercise year" :
      field === "tenor" && desk === "bermudan" ? "Final swap maturity year" :
      field === "foreign" && desk === "equity" ? "Dividend yield %" : field === "domestic" && desk === "equity" ? "Risk-free rate %" :
      field === "spot" && desk === "xccy" ? "Spot · " + deal.foreignCurrency + " per USD" : labels[field];
    const guided = field === "spot" || field === "strike" || field === "initialFx" || field === "notional";
    const anchor = field === "notional" ? 1e6 : field === "initialFx" || field === "spot" || field === "strike"
      ? desk === "fx" ? fxPairs[deal.pair].spot : desk === "xccy" ? deal.foreignCurrency === "INR" ? 84.5 : .92 : 24000 : value;
    return <StepInput key={field} title={title} value={value} min={min} max={max} step={step}
      rangeMin={guided ? Math.max(min, anchor * .5) : min} rangeMax={guided ? Math.min(max, anchor * 1.5) : max}
      change={(value) => update({ ...deal, [field]: value })} />;
  }

  const sideLabels = !isRates ? ["Call", "Put"] : ["Payer", "Receiver"];
  return <>
    <header className="desk-hero">
      <div><p className="eyebrow"><FlaskConical size={15} /> Derivatives & rates lab</p>
        <h1>Finance Workbench<span>.</span></h1><p>Price a trade, inspect the model, then stress the result.</p></div>
      <div className="hero-actions"><a className="button-outline" href={baseUrl + "tools/"}>Browse {tools.length} calculators</a>
        <button type="button" className="button-outline" onClick={() => void copyPermalink()}>{copied ? "Copied ✓" : "Copy deal link"}</button><button type="button" className="ui-btn-primary action" onClick={() => void share()}><ArrowDownToLine size={16} /> Share Pricing Card</button></div>
    </header>
    <nav className="desk-switch" aria-label="Asset class">
      {desks.map((name) => <button key={name} type="button" aria-pressed={desk === name} onClick={() => {
        selected(name); setNode(undefined); setShockResult(undefined); setScrub(null); setNotice("");
        playTone("pop"); trackEvent("activate");
      }}>{deskNames[name]}</button>)}
    </nav>
    <div className="workbench">
      <aside className="explain-rail">
        <section className="qd-panel explainer"><p className="eyebrow">Model notes</p><h2>{explanation.heading}</h2><p>{explanation.idea}</p>
          <pre aria-label="Pricing formula">{explanation.formula}</pre>
          <p className="eyebrow risk-label">Dominant risk</p><p>{explanation.risk}</p></section>
        <details className="qd-panel assumptions"><summary>Assumptions & glossary</summary><p>Results are educational scenario calculations. Day-count and compounding conventions are simplified for interactive exploration; validate against your market conventions before use.</p><dl><dt>Spot</dt><dd>Current underlying or exchange-rate level.</dd><dt>Strike</dt><dd>Contract level at which an option is exercised.</dd><dt>Volatility</dt><dd>Annualized uncertainty input, expressed as a percentage.</dd><dt>Discount factor</dt><dd>Present-value multiplier for a future cashflow.</dd></dl><a href="https://www.investopedia.com/financial-term-dictionary-4769738" target="_blank" rel="noreferrer">More terms at Investopedia ↗</a></details>
        {output.caveat && <section className="qd-panel caveat"><CircleHelp size={17} /><p>{output.caveat}</p></section>}
      </aside>

      <section className="visual-stage" aria-label={deskNames[desk] + " charts and results"}>
        <section className="qd-panel valuation"><div><span>{output.summaryLabel}</span><strong>{primary}</strong></div>
          <dl>{output.metrics.map((metric) => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl></section>
        <div className="plot-stack" ref={plots}>
          {output.charts.map((chart, index) => <section className="qd-panel chart-card" key={desk + chart.title}>
            <Plot chart={chart} updateCurve={curveChange} sync={scrub} onSync={setScrub} inspect={index === 0 ? (time, rate) => setNode({ time, rate }) : undefined} />
            {index === 0 && output.nodes && <div className="node-readout">
              {inspected ? <><strong>{n(inspected.time)}Y · {n(inspected.rate * 100, 3)}%</strong>
                <span>Exercise {money(inspected.exercise, currency)}</span><span>Continue {money(inspected.continuation, currency)}</span>
                <span>{inspected.take ? "Optimal exercise" : "Optimal continuation"}</span></> : "Scrub the lattice to inspect an eligible exercise node."}
            </div>}
          </section>)}
        </div>
        {output.schedule && <details className="qd-panel schedule"><summary>Cashflows and exercise dates</summary>
          <div className="table-scroll"><table><thead><tr>{output.schedule.headings.map((heading) => <th key={heading}>{heading}</th>)}</tr></thead>
            <tbody>{output.schedule.rows.map((row, i) => <tr key={i}>{row.map((value, j) => <td key={j}>{value}</td>)}</tr>)}</tbody></table></div>
        </details>}
      </section>

      <aside className="control-rail">
        <section className="qd-panel control-deck">
          <h2><SlidersHorizontal size={17} /> Trade controls</h2>
          <button type="button" className="button-outline preset-action" onClick={() => { update(presets[desk]); playTone("pop"); }}>{explanation.preset}</button>
          {desk !== "xccy" && <div className="side-switch">{([1, -1] as const).map((side, i) => <button type="button" key={side}
            aria-pressed={deal.side === side} onClick={() => { update({ ...deal, side }); playTone("click"); }}>{sideLabels[i]}</button>)}</div>}
          {desk === "fx" && <Select title="Currency pair" value={deal.pair} onChange={(value) => {
            const pair = value as Pair;
            const { spot, domestic, foreign } = fxPairs[pair];
            update({ ...deal, pair, spot, strike: Math.round(spot * 1.006 * 1000) / 1000, domestic, foreign });
          }}>{Object.keys(fxPairs).map((pair) => <option key={pair}>{pair}</option>)}</Select>}
          {desk === "xccy" && <Select title="Foreign curve" value={deal.foreignCurrency} onChange={(value) => {
            const foreignCurrency = value as Deal["foreignCurrency"];
            const spot = foreignCurrency === "EUR" ? .92 : 84.5;
            update({ ...deal, foreignCurrency, spot, initialFx: spot, foreignCurve: foreignCurrency === "EUR" ? [2.14, 2.17, 2.3, 2.44, 2.67, 2.9] : presets.xccy.foreignCurve });
          }}><option value="INR">INR MIBOR / OIS</option><option value="EUR">EUR €STR</option></Select>}
          {desk === "equity" && <Select title="Exercise" value={deal.exercise} onChange={(value) => update({ ...deal, exercise: value as Deal["exercise"] })}>
            <option value="european">European</option><option value="american">American</option></Select>}
          {desk === "swaption" && <Select title="Volatility model" value={deal.model} onChange={(value) => update({ ...deal, model: value as Deal["model"] })}>
            <option value="black">Black-76</option><option value="normal">Bachelier normal</option></Select>}
          {desk !== "fx" && desk !== "xccy" && <Select title="Reporting currency" value={deal.currency} onChange={(value) => update({ ...deal, currency: value as Deal["currency"] })}>
            <option>USD</option><option>INR</option><option>EUR</option></Select>}
          {numericFields.map(numberInput)}
          {isRates && <details className="curve-controls"><summary>Zero curve inputs</summary>
            <Select title="Curve method" value={deal.curveMode} onChange={(value) => update({ ...deal, curveMode: value as Deal["curveMode"] })}>
              <option value="log-linear">Log-linear discount factors</option><option value="nelson-siegel">Nelson–Siegel fit</option></Select>
            {(desk === "xccy" ? (["curve", "foreignCurve"] as const) : (["curve"] as const)).map((key) =>
              <div key={key} className="curve-fields">{deal[key].map((value, i) => <StepInput key={i}
                title={(desk === "xccy" ? key === "curve" ? "USD " : deal.foreignCurrency + " " : "") + maturityLabels[i] + " zero %"}
                value={value} min={-3} max={18} step={.01} change={(value) => curveChange(key, i, value)} />)}</div>)}
          </details>}
        </section>
        <section className="qd-panel stress"><h2><Zap size={16} /> Stress test</h2>
          <div>{shocks.map((shock) => <button type="button" className="button-outline" key={shock.label} onClick={() => {
            const scenario = applyShock(desk, deal, shock);
            setShockResult({ name: shock.label, base: output.summary, shocked: scenario ? analyze(desk, scenario).summary : null });
            playTone("click"); trackEvent("activate");
          }}>{shock.label}</button>)}</div>
          {shockResult && <p role="status"><strong>{shockResult.name}</strong><br />
            {shockResult.shocked === null || shockResult.base === null ? "Model unavailable for this shock." :
              `Shocked ${money(shockResult.shocked, currency)} · Change ${money(shockResult.shocked - shockResult.base, currency)}`}</p>}
          <div className="custom-shocks"><label>Rate bp <input type="number" value={customRate} onChange={(event) => setCustomRate(event.currentTarget.valueAsNumber || 0)} /></label><label>Vol pts <input type="number" value={customVol} onChange={(event) => setCustomVol(event.currentTarget.valueAsNumber || 0)} /></label><label>Spot % <input type="number" value={customSpot} onChange={(event) => setCustomSpot(event.currentTarget.valueAsNumber || 0)} /></label><button type="button" className="button-outline" onClick={() => { const scenario = applyShock(desk, applyShock(desk, applyShock(desk, deal, { field: "rate", amount: customRate / 100, label: "" }) ?? deal, { field: "vol", amount: customVol / 100, label: "" }) ?? deal, { field: "spot", amount: customSpot / 100, label: "" }); setShockResult({ name: "Custom combined shock", base: output.summary, shocked: scenario ? analyze(desk, scenario).summary : null }); }}>Apply combined</button></div>
        </section>
      </aside>
    </div>
    <section className="qd-panel save-section">
      <form onSubmit={(event) => { event.preventDefault(); const name = dealName.trim(); if (name) { save(name); setDealName(""); } }}>
        <input aria-label="Deal name" value={dealName} onChange={(event) => setDealName(event.currentTarget.value)} maxLength={40} placeholder="Name this deal" />
        <button type="submit" className="button-outline"><BookmarkPlus size={16} /> Save Deal</button>
      </form>
      {saved.length > 0 && <div className="saved-deals">{saved.map((item, index) => <div key={index}>
        <button type="button" className="button-outline" onClick={() => { load(item); setNode(undefined); setShockResult(undefined); }}>{item.name}</button>
        <button type="button" className="icon-button" aria-label={"Remove " + item.name} onClick={() => discard(index)}>×</button>
      </div>)}</div>}
      <p role="status">{notice}</p>
    </section>
    {notice && <div className="toast" role="status" aria-live="polite">{notice}</div>}
  </>;
}
