import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { ChartData, Point } from "../lib/deskData";

const width = 660;
const plotLeft = 66;
const plotRight = width - 22;
const plotTop = 18;
const colors = ["var(--accent)", "var(--plot-secondary)", "var(--plot-tertiary)", "var(--text-muted)"];
const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3, notation: "compact", compactDisplay: "short" });
const label = (value: number) => Math.abs(value) >= .000001 && Math.abs(value) < .001 ? value.toExponential(1) : format.format(value);
const bounds = (values: number[], withZero = false) => {
  const min = Math.min(...values, ...(withZero ? [0] : []));
  const max = Math.max(...values, ...(withZero ? [0] : []));
  return min === max ? [min - 0.5, max + 0.5] : [min, max];
};

type Props = { chart: ChartData; updateCurve?: (key: "curve" | "foreignCurve", index: number, rate: number) => void;
  inspect?: (time: number, rate: number) => void; small?: boolean; sync?: number | null; onSync?: (position: number | null) => void };

export function Plot({ chart, updateCurve, inspect, small = false, sync, onSync }: Props) {
  const height = small ? 190 : 242;
  const plotBottom = height - 38;
  const drag = useRef<{ index: number; min: number; max: number } | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const latticePoints = chart.lattice?.flatMap((row) => row.nodes.map((node): Point => [row.time, node.rate * 100])) ?? [];
  const all = [...chart.series.flatMap((series) => [...series.points, ...(series.lower ?? [])]), ...(chart.curve?.points ?? []), ...latticePoints]
    .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y));
  if (!all.length) return <p className="chart-empty">No curve for the selected model inputs.</p>;

  const [minX, maxX] = bounds([...all.map(([x]) => x), ...(chart.strike === undefined ? [] : [chart.strike])]);
  const [dataMin, dataMax] = bounds(all.map(([, y]) => y), chart.series.some((series) => series.style === "area" || series.style === "bar"));
  const padding = (dataMax - dataMin) * .06;
  const minY = dataMin < 0 ? dataMin - padding : dataMin === 0 ? dataMin : dataMin - padding;
  const maxY = dataMax + padding;
  const x = (value: number) => plotLeft + (value - minX) / (maxX - minX) * (plotRight - plotLeft);
  const y = (value: number) => plotBottom - (value - minY) / (maxY - minY) * (plotBottom - plotTop);
  const line = (points: Point[]) => points.map(([a, b], i) => (i ? "L" : "M") + x(a).toFixed(2) + "," + y(b).toFixed(2)).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  const local = cursor ?? (sync === null || sync === undefined ? null : { x: sync, y: .5 });
  const xValue = local === null ? null : minX + local.x * (maxX - minX);
  const nearest = chart.series.flatMap((item, i) => {
    if (xValue === null || !item.points.length) return [];
    const candidates = item.points.filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
    if (!candidates.length) return [];
    const distance = ([a,b]: Point) => Math.abs((a - xValue) / (maxX - minX)) +
      (chart.lattice && cursor ? Math.abs((plotBottom - y(b)) / (plotBottom - plotTop) - cursor.y) * .45 : 0);
    const point = candidates.reduce((best, value) => distance(value) < distance(best) ? value : best);
    return [{ point, name: item.label, color: colors[i % colors.length] }];
  });

  function pointer(event: PointerEvent<SVGSVGElement>) {
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const fx = Math.min(1, Math.max(0, (p.x - plotLeft) / (plotRight - plotLeft)));
    const fy = Math.min(1, Math.max(0, (plotBottom - p.y) / (plotBottom - plotTop)));
    setCursor({ x: fx, y: fy });
    onSync?.(fx);
    if (drag.current && chart.curve) {
      const { index, min, max } = drag.current;
      const rate = min + fy * (max - min);
      updateCurve?.(chart.curve.key, index, Math.max(-3, Math.min(18, Math.round(rate * 100) / 100)));
    }
    if (inspect && chart.lattice) inspect(minX + fx * (maxX - minX), minY + fy * (maxY - minY));
  }

  return <div className="plot" data-export-plot>
    <div className="plot-heading"><h3>{chart.title}</h3><span>{chart.yUnit}</span></div>
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chart.title} fontFamily="system-ui, sans-serif"
      style={{ touchAction: chart.curve ? "none" : "pan-y" }}
      onPointerMove={pointer} onPointerDown={pointer}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      onPointerLeave={() => { if (!drag.current) { setCursor(null); onSync?.(null); } }}>
      {ticks.map((tick) => {
        const a = minX + tick * (maxX - minX);
        const b = minY + tick * (maxY - minY);
        return <g key={tick} fill="var(--text-muted)" fontSize="11">
          <path d={`M${plotLeft} ${y(b)}H${plotRight}M${x(a)} ${plotTop}V${plotBottom}`} fill="none" stroke="var(--border)" strokeDasharray="2 4" />
          <text x={plotLeft - 8} y={y(b) + 4} textAnchor="end">{label(b)}</text>
          <text x={x(a)} y={plotBottom + 17} textAnchor="middle">{label(a)}</text>
        </g>;
      })}
      <text x={plotRight} y={height - 5} textAnchor="end" fill="var(--text-muted)" fontSize="10">{chart.xUnit}</text>
      {chart.strike !== undefined && <line x1={x(chart.strike)} x2={x(chart.strike)} y1={plotTop} y2={plotBottom}
        stroke="var(--text-muted)" strokeDasharray="4 4" />}
      {chart.lattice?.slice(0, -1).map((row, i) => {
        const next = chart.lattice![i + 1];
        const targetRates = new Map(next.nodes.map((node) => [node.j, node.rate]));
        const links = row.nodes.flatMap((node) => node.targets.flatMap((target) => {
          const rate = targetRates.get(target);
          return rate === undefined ? [] : [`M${x(row.time)},${y(node.rate * 100)}L${x(next.time)},${y(rate * 100)}`];
        }));
        return <path key={i} d={links.join(" ")} stroke="var(--border)" fill="none" opacity=".66" />;
      })}
      {chart.series.map((item, i) => {
        const points = item.points.filter(([a, b]) => Number.isFinite(a) && Number.isFinite(b));
        if (!points.length) return null;
        const color = colors[i % colors.length];
        if (item.style === "dot") return <g key={item.label}>{points.map(([a, b], j) =>
          <circle key={j} cx={x(a)} cy={y(b)} r="3.15" fill={color} />)}</g>;
        if (item.style === "bar") {
          const zero = y(Math.max(minY, Math.min(maxY, 0)));
          const barWidth = Math.min(23, (plotRight - plotLeft) / (points.length * 2.4));
          const barCount = chart.series.filter((entry) => entry.style === "bar").length;
          const offset = barCount > 1 ? (i === 0 ? -barWidth : 0) : -barWidth / 2;
          return <g key={item.label}>{points.map(([a, b], j) =>
            <rect key={j} x={x(a) + offset} y={Math.min(y(b), zero)} width={barWidth}
              height={Math.max(1, Math.abs(y(b) - zero))} fill={color} opacity=".82" rx="1.5" />)}</g>;
        }
        const lower = item.lower ?? points.map(([a]) => [a, minY] as Point);
        const fill = line([...points, ...lower.slice().reverse()]) + "Z";
        return <g key={item.label}>
          {(item.style === "area" || item.style === "band") && <path d={fill} fill={color} opacity=".17" />}
          {item.style !== "band" && <path d={line(points)} stroke={color} fill="none" strokeWidth="2.2" strokeDasharray={item.style === "dash" ? "5 4" : undefined} />}
        </g>;
      })}
      {chart.curve?.points.map(([a, b], i) => <circle key={i} cx={x(a)} cy={y(b)} r="6" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2"
        style={{ cursor: "ns-resize" }} onPointerDown={(event) => {
          event.stopPropagation();
          event.currentTarget.ownerSVGElement?.setPointerCapture(event.pointerId);
          drag.current = { index: i, min: minY, max: maxY };
        }} />)}
      {xValue !== null && <g pointerEvents="none">
        <line x1={x(xValue)} x2={x(xValue)} y1={plotTop} y2={plotBottom} stroke="var(--text-primary)" opacity=".7" />
        {nearest.map(({ point: [a, b], name, color }) => <circle key={name} cx={x(a)} cy={y(b)} r="4" fill={color} stroke="var(--bg-surface)" />)}
      </g>}
    </svg>
    <div className="plot-legend">{chart.series.map((item, i) => <span key={item.label}>
      <i style={{ background: colors[i % colors.length] }} />{item.label}
      {nearest.find((value) => value.name === item.label) && <b>{" " + label(nearest.find((value) => value.name === item.label)!.point[1])}</b>}
    </span>)}</div>
    {chart.inset && <Plot chart={chart.inset} updateCurve={updateCurve} small />}
  </div>;
}
