import type { Metric } from "./deskData";

export async function pricingCard(container: HTMLElement, title: string, value: string, metrics: Metric[]) {
  const svgs = [...container.querySelectorAll("svg")];
  if (!svgs.length) throw new Error("No active chart.");
  const theme = getComputedStyle(container);
  const renders = await Promise.all(svgs.map(async (svg) => {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const view = svg.viewBox.baseVal;
    clone.setAttribute("width", String(view.width));
    clone.setAttribute("height", String(view.height));
    for (const element of clone.querySelectorAll("[fill], [stroke]")) {
      for (const attr of ["fill", "stroke"]) {
        const color = element.getAttribute(attr);
        if (color?.startsWith("var(")) element.setAttribute(attr, theme.getPropertyValue(color.slice(4, -1)).trim());
      }
    }
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml;charset=utf-8" }));
    try {
      const image = new Image();
      image.src = url;
      await image.decode();
      return { image, height: view.height, title: svg.getAttribute("aria-label") ?? "" };
    } finally { URL.revokeObjectURL(url); }
  }));
  const canvas = document.createElement("canvas");
  canvas.width = 1440;
  canvas.height = 2 * (213 + renders.reduce((sum, plot) => sum + plot.height + 24, 0));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is unavailable.");
  ctx.scale(2, 2);
  ctx.fillStyle = theme.getPropertyValue("--bg-surface");
  ctx.fillRect(0, 0, 720, canvas.height / 2);
  ctx.fillStyle = theme.getPropertyValue("--text-primary");
  ctx.font = "bold 28px Georgia";
  ctx.fillText(title, 29, 45, 660);
  ctx.font = "bold 20px system-ui";
  ctx.fillText(value, 29, 77, 660);
  ctx.font = "13px system-ui";
  metrics.slice(0, 6).forEach((metric, i) => ctx.fillText(metric.label + "  " + metric.value, 29 + (i % 2) * 335, 103 + Math.floor(i / 2) * 21, 322));
  let top = 164;
  for (const plot of renders) {
    ctx.fillText(plot.title, 29, top + 12);
    ctx.drawImage(plot.image, 29, top + 16);
    top += plot.height + 24;
  }
  ctx.fillText("finance.004044.xyz", 29, top + 21);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("PNG encoding failed.");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "finance-workbench-pricing-card.png";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
