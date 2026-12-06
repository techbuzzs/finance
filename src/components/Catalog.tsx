import { useEffect, useMemo, useState } from "react";
import { ArrowDownToLine, Search } from "lucide-react";
import { displayResult, groups, siblingTools, tools } from "../lib/catalog";
import type { Tool } from "../lib/catalog";
import { pricingCard } from "../lib/card";
import { Plot } from "./Plot";
import { baseUrl } from "./Desk";
import { trackEvent } from "../lib/track";
import { useRef } from "react";
import { parseVector } from '../lib/vectorInput';

export const toolUrl = (slug: string) => baseUrl + "tools/" + slug + "/";

function subcategory(entry: Tool) {
  const text = `${entry.name} ${entry.description}`.toLowerCase();
  if (/option|greek|volatil|strike|call|put|swaption/.test(text)) return "Pricing & Greeks";
  if (/bond|duration|yield|coupon|treasury|credit|spread/.test(text)) return "Bonds & Curves";
  if (/portfolio|asset|allocation|concentration|sharpe|drawdown|risk parity/.test(text)) return "Portfolio & Risk";
  if (/regression|distribution|probability|poisson|normal|statistic|forecast|time series/.test(text)) return "Statistics & Models";
  if (/fx|currency|exchange|forward points/.test(text)) return "FX & Currency";
  if (/insurance|loss|claim|severity|premium|reserve/.test(text)) return "Insurance & Actuarial";
  if (/budget|revenue|margin|cash flow|valuation|wacc|capital|ebitda|saas/.test(text)) return "Business & Valuation";
  if (/trade|execution|slippage|margin|position|kelly/.test(text)) return "Trading & Execution";
  return "Core Calculators";
}

export function Directory() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [subfilter, setSubfilter] = useState("");
  const match = query.trim().toLowerCase();
  const visible = tools.filter((entry) => (!filter || entry.group === filter) && (!subfilter || subcategory(entry) === subfilter) &&
    [entry.name, entry.description, entry.group].join(" ").toLowerCase().includes(match));
  const groupedCount = (group: string) => tools.filter((entry) => entry.group === group).length;
  const browsing = Boolean(match || subfilter || (filter && subfilter));
  const inCategory = Boolean(filter && !match && !subfilter);
  const subcategories = filter ? [...new Set(tools.filter((entry) => entry.group === filter).map(subcategory))] : [];
  const featured = tools.slice(0, 6);
  return <>
    <header className="desk-hero catalog-hero"><div><p className="eyebrow">Finance Workbench</p>
      <h1>Find your tool<span>.</span></h1><p>{tools.length} tools · search, filter, calculate.</p></div>
      <div className="hero-actions"><a className="button-outline" href="https://www.investopedia.com/financial-term-dictionary-4769738" target="_blank" rel="noreferrer">Glossary ↗</a><a className="button-outline" href={baseUrl}>Open workbench</a></div></header>
    <section className="qd-panel filters" aria-label="Filter calculators">
      <label><Search size={18} /><input placeholder="Search calculators" aria-label="Search calculators" type="search" value={query}
        onChange={(event) => setQuery(event.currentTarget.value)} /></label>
      <select aria-label="Finance category" value={filter} onChange={(event) => setFilter(event.currentTarget.value)}>
        <option value="">All categories</option>{groups.map((group) => <option key={group}>{group}</option>)}
      </select><span role="status">{visible.length} tools</span>
    </section>
    {!browsing && !filter && <>
      <section className="catalog-section"><div className="section-heading"><h2>Browse by category</h2><span>{tools.length} tools</span></div>
        <div className="category-grid">{groups.map((group, index) => <button className={`category-tile category-tone-${index % 6}`} key={group} onClick={() => setFilter(group)}>
          <span className="category-glyph">{["◈", "⌁", "▣", "∿", "◎", "◌"][index % 6]}</span><strong>{group}</strong><small>{groupedCount(group)} tools</small>
        </button>)}</div>
      </section>
      <section className="catalog-section"><div className="section-heading"><h2>Featured tools</h2><span>Quick start</span></div><div className="tool-grid featured-grid">{featured.map((entry) => <a className="qd-panel tool-card" key={entry.slug} href={toolUrl(entry.slug)}><strong>{entry.name}</strong><span>{entry.group}</span></a>)}</div></section>
    </>}
    {browsing && <nav className="category-pills" aria-label="Tool categories"><button className={!filter ? "active" : ""} onClick={() => {setFilter("");setSubfilter("")}}>All</button>{groups.map((group) => <button className={filter === group ? "active" : ""} key={group} onClick={() => {setFilter(group);setSubfilter("")}}>{group}</button>)}</nav>}
    {inCategory && <section className="catalog-section"><div className="section-heading"><h2>{filter}</h2><span>Choose a focus area</span></div><div className="category-grid subcategory-grid">{subcategories.map((item, index) => <button className={`category-tile category-tone-${index % 6}`} key={item} onClick={() => setSubfilter(item)}><span className="category-glyph">{["◈", "⌁", "▣", "∿", "◎", "◌"][index % 6]}</span><strong>{item}</strong><small>{tools.filter((entry) => entry.group === filter && subcategory(entry) === item).length} tools</small></button>)}</div></section>}
    {browsing && groups.map((group) => {
      const matches = visible.filter((entry) => entry.group === group);
      return matches.length ? <section className="tool-group" key={group}><h2>{group}</h2>
        <div className="tool-grid">{matches.map((entry) => <a className="qd-panel tool-card" key={entry.slug} href={toolUrl(entry.slug)}>
          <strong>{entry.name}</strong><span>{entry.description}</span></a>)}</div></section> : null;
    })}
    {!visible.length && <p className="qd-panel no-tool">No matching calculators.</p>}
  </>;
}

function quantize(value: number, field: Tool["fields"][number]) {
  const decimals = field.step.toString().split(".")[1]?.length ?? 0;
  const stepped = Math.round((value - field.min) / field.step) * field.step + field.min;
  return Math.max(field.min, Math.min(field.max, Number(stepped.toFixed(decimals))));
}

export function ToolPage({ tool }: { tool: Tool }) {
  const defaults = useMemo(() => tool.fields.map((entry) => entry.initial), [tool]);
  const [values, setValues] = useState(defaults);
  const [dimension, setDimension] = useState(0);
  const [computed, setComputed] = useState<number[]>();
  const [working, setWorking] = useState(false);
  const [notice, setNotice] = useState("");
  const [pasted,setPasted]=useState<Record<string,string>>({});
  const worker = useRef<Worker | null>(null);
  const plot = useRef<HTMLDivElement>(null);
  const sequence = useRef(0);
  const field = tool.fields[dimension];
  const samples = useMemo(() => {
    const step = Math.max(field.step, Math.abs(values[dimension]) * .08, .025);
    const min = Math.max(field.min, values[dimension] - step * 4);
    const max = Math.min(field.max, values[dimension] + step * 4);
    return [...new Set(Array.from({ length: tool.heavy ? 9 : 33 }, (_, i) => quantize(min + (max - min) * i / (tool.heavy ? 8 : 32), field)))];
  }, [dimension, field, tool.heavy, values]);
  const scenarios = useMemo(() => [values, defaults, ...samples.map((x) => values.map((value, i) => i === dimension ? x : value))],
    [defaults, dimension, samples, values]);
  const direct = useMemo(() => tool.heavy ? undefined : scenarios.map(tool.calculate), [scenarios, tool]);

  useEffect(() => {
    if (!tool.heavy) return;
    const instance = new Worker(new URL("../lib/tool.worker.ts", import.meta.url), { type: "module" });
    instance.onmessage = (event: MessageEvent<{ revision: number; results: number[] }>) => {
      if (event.data.revision !== sequence.current) return;
      setComputed(event.data.results);
      setWorking(false);
    };
    instance.onerror = () => { setWorking(false); setNotice("The calculation worker could not run."); };
    worker.current = instance;
    return () => { instance.terminate(); worker.current = null; };
  }, [tool]);

  useEffect(() => {
    if (!tool.heavy) return;
    const revision = ++sequence.current;
    setWorking(true);
    const timer = setTimeout(() => worker.current?.postMessage({ slug: tool.slug, values: scenarios, revision }), 65);
    return () => clearTimeout(timer);
  }, [tool, scenarios]);

  const calculations = direct ?? (working ? undefined : computed);
  const answer = working ? "Calculating…" : calculations ? displayResult(calculations[0], tool.unit) : "Preparing model…";
  const sensitivity = samples.flatMap((x, i): [number, number][] => {
    const y = calculations?.[i + 2];
    return typeof y === "number" && Number.isFinite(y) ? [[x, y]] : [];
  });
  const siblings = siblingTools(tool);
  return <>
    <header className="desk-hero"><div><p className="eyebrow">{tool.group}</p><h1>{tool.name}<span>.</span></h1>
      <p>{tool.description}</p></div><a className="button-outline" href={baseUrl + "tools/"}>All calculators</a></header>
    <div className="workbench tool-bench">
      <aside className="qd-panel explainer"><h2>Calculation</h2><pre aria-label="Pricing formula">{tool.formula}</pre>
        <h3>Worked example</h3><dl className="example-list">{tool.fields.map((entry) => <div key={entry.name}><dt>{entry.name}</dt><dd>{entry.initial}</dd></div>)}</dl>
        <p>{calculations ? displayResult(calculations[1], tool.unit) : "Calculating example…"}</p></aside>
      <section className="visual-stage">
        <div className="qd-panel valuation"><div><span>Calculated result</span><strong aria-live="polite">{answer}</strong></div></div>
        {calculations && !Number.isFinite(calculations[0]) && <p className="qd-panel" role="status">These inputs do not produce a supported result. Check the model assumptions above, strike ordering, date ordering, and nonzero denominators.</p>}
        <div className="qd-panel chart-card" ref={plot}><Plot chart={{ title: "Parameter sensitivity", xUnit: field.name, yUnit: tool.unit || "Result",
          series: [{ label: "Calculated result", points: sensitivity, style: "area" }] }} /></div>
        <details className="qd-panel schedule"><summary>Sensitivity table</summary><div className="table-scroll"><table><thead><tr><th>{field.name}</th><th>Result</th></tr></thead>
          <tbody>{sensitivity.map(([x,y]) => <tr key={x}><td>{x}</td><td>{displayResult(y, tool.unit)}</td></tr>)}</tbody></table></div></details>
      </section>
      <aside className="qd-panel control-deck">
        <h2>Inputs</h2>
        {tool.pasteGroups?.map(group=><div className="calculator-field" key={group.label}>
          <label>{group.label}<textarea aria-label={`Paste ${group.label}`} rows={3} maxLength={5000}
            style={{width:'100%',maxWidth:'100%',boxSizing:'border-box',font:'inherit',resize:'vertical'}}
            value={pasted[group.label]??''} onChange={event=>setPasted(previous=>({...previous,[group.label]:event.target.value}))} /></label>
          <small>Paste exactly {group.count} values in displayed order. Use decimal points; commas, spaces and newlines separate values.</small>
          <button className="button-outline" type="button" onClick={()=>{
            const result=parseVector(pasted[group.label]??'',tool.fields.slice(group.start,group.start+group.count));
            if('error' in result){setNotice(result.error);return;}
            setValues(previous=>previous.map((value,i)=>i>=group.start&&i<group.start+group.count?result.values[i-group.start]:value));
            setNotice(`Applied ${group.count} values, rounded to the input precision.`);
          }}>Apply {group.label}</button>
        </div>)}
        {tool.fields.map((entry, i) => <label className="calculator-field" key={entry.name}>{entry.name}
          <input aria-label={entry.name} type="number" min={entry.min} max={entry.max} step={entry.step} key={values[i]}
            defaultValue={values[i]} onBlur={(event) => {
              const input = event.currentTarget;
              const n = input.valueAsNumber;
              const value = Number.isFinite(n) ? quantize(n, entry) : values[i];
              setValues((previous) => previous.map((old, index) => index === i ? value : old));
              input.value = String(value);
            }} onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }} /></label>)}
        <label className="deck-select">Sensitivity input <select value={dimension} onChange={(event) => setDimension(+event.currentTarget.value)}>
          {tool.fields.map((entry, i) => <option key={entry.name} value={i}>{entry.name}</option>)}</select></label>
        <div className="calculator-actions"><button type="button" className="button-outline" onClick={() => {setValues(defaults);setPasted({});setNotice('');}}>Reset</button>
          <button type="button" className="button-outline" disabled={working || !calculations || !Number.isFinite(calculations[0]) || sensitivity.length === 0} onClick={() => {
            if (plot.current) void pricingCard(plot.current, tool.name, answer, []).then(() => {
              setNotice("Pricing card downloaded."); trackEvent("share");
            }).catch(() => setNotice("The pricing card could not be exported."));
          }}><ArrowDownToLine size={15} /> Share Pricing Card</button></div><p role="status">{notice}</p>
      </aside>
    </div>
    <section className="tool-group"><h2>Related calculators</h2><div className="tool-grid">
      {siblings.map((entry) => <a className="qd-panel tool-card" key={entry.slug} href={toolUrl(entry.slug)}><strong>{entry.name}</strong><span>{entry.description}</span></a>)}
    </div></section>
  </>;
}
