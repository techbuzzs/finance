import { APP_CONFIG } from "./appConfig";
import { currentApp, httpsUrl, loadRegistry } from "./registry";
import type { Tool } from "./catalog";

const primary = "https://finance.004044.xyz";
export function initializeSeo(tool?: Tool, directory = false) {
  const suffix = tool ? "/tools/" + tool.slug + "/" : directory ? "/tools/" : "/";
  const title = tool ? tool.name + " | Finance Workbench" : directory ? "Finance Calculators | Finance Workbench" : APP_CONFIG.APP_NAME;
  const description = tool?.description ?? APP_CONFIG.APP_TAGLINE;
  function metadata(origin: string) {
    const canonical = new URL(suffix, origin).href;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", new URL("/og-card.png", origin).href);
  }
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  metadata(primary);
  return loadRegistry().then((entries) => {
    const entry = httpsUrl(currentApp(entries)?.primaryUrl);
    if (entry) metadata(new URL(entry).origin);
    return entries;
  });
}
