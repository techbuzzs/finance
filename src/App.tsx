import { useEffect, useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import AppShell from "./components/AppShell";
import { Directory, ToolPage } from "./components/Catalog";
import { Desk, baseUrl } from "./components/Desk";
import type { Saved } from "./components/Desk";
import NetworkFooter from "./components/NetworkFooter";
import RelatedToolsBar from "./components/RelatedToolsBar";
import InfoPage from "./components/InfoPage";
import { tools } from "./lib/catalog";
import { desks, isDeal, presets } from "./lib/deskConfig";
import type { Deal, Desk as DeskId } from "./lib/deskConfig";
import type { RegistryApp } from "./lib/registry";
import { initializeSeo } from "./lib/seo";
import { createStorage } from "./lib/storage";
import { installTracking } from "./lib/track";
import "./styles/quantdesk.css";

type Lab = { version: 1; desk: DeskId; deals: Record<DeskId, Deal>; saved: Saved[] };
const initial: Lab = { version: 1, desk: "fx", deals: presets, saved: [] };
function validLab(value: unknown): value is Lab {
  if (!value || typeof value !== "object") return false;
  const lab = value as Partial<Lab>;
  return lab.version === 1 && desks.includes(lab.desk as DeskId) && !!lab.deals &&
    desks.every((desk) => isDeal(lab.deals![desk])) && Array.isArray(lab.saved) && lab.saved.length <= 24 &&
    lab.saved.every((entry) => entry && typeof entry.name === "string" && entry.name.trim().length > 0 && entry.name.length <= 40 &&
      desks.includes(entry.desk) && isDeal(entry.deal));
}
const storage = createStorage("quantdesk:lab", validLab);
function sharedLab(): Lab | undefined {
  const encoded = new URLSearchParams(window.location.search).get("deal");
  if (!encoded) return undefined;
  try {
    const value = JSON.parse(decodeURIComponent(atob(encoded))) as Lab & { deal?: Deal };
    if (value.deal && desks.includes(value.desk)) {
      const merged = { ...initial, desk: value.desk, deals: { ...initial.deals, [value.desk]: value.deal } };
      return validLab(merged) ? merged : undefined;
    }
    return validLab(value) ? value : undefined;
  } catch { return undefined; }
}
const path = window.location.pathname.slice(baseUrl.length).split("/").filter(Boolean);
const chosenTool = path[0] === "tools" && path[1] ? tools.find((entry) => entry.slug === path[1]) : undefined;
const infoKind = path[0] === "about" || path[0] === "contact" || path[0] === "support" || path[0] === "buymeacoffee" ? path[0] : undefined;

export default function App() {
  const [lab, setLab] = useState(() => sharedLab() ?? storage.read() ?? initial);
  const [revision, setRevision] = useState(0); const [apps, setApps] = useState<RegistryApp[]>([]);
  const [notice, setNotice] = useState("");
  const file = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let mounted = true;
    const stop = installTracking();
    void initializeSeo(chosenTool, path[0] === "tools" && !chosenTool).then((apps) => { if (mounted) setApps(apps); }).catch(() => {});
    return () => { mounted = false; stop(); };
  }, []);

  function update(next: Lab) {
    setLab(next);
    return storage.write(next);
  }

  const isDirectory = path[0] === "tools";
  return <AppShell footer={<NetworkFooter />}>
    {infoKind ? <InfoPage kind={infoKind === "buymeacoffee" ? "coffee" : infoKind} /> : chosenTool ? <ToolPage tool={chosenTool} /> : isDirectory ? <Directory /> :
      <Desk key={lab.desk + revision} desk={lab.desk} deal={lab.deals[lab.desk]} selected={(desk) => update({ ...lab, desk })}
        change={(deal) => update({ ...lab, deals: { ...lab.deals, [lab.desk]: deal } })}
        saved={lab.saved} save={(name) => {
          const existing = lab.saved.filter((item) => item.name !== name);
          if (existing.length >= 24) { setNotice("Up to 24 deals can be saved."); return; }
          setNotice(update({ ...lab, saved: [...existing, { name, desk: lab.desk, deal: lab.deals[lab.desk] }] }) ? "Deal saved." : "Deal saved for this session.");
        }}
        load={({ desk, deal }) => update({ ...lab, desk, deals: { ...lab.deals, [desk]: deal } })}
        discard={(index) => update({ ...lab, saved: lab.saved.filter((_, i) => i !== index) })} />}
    {!isDirectory && <section className="qd-panel backup">
      <h2>Deal backup</h2><div className="backup-actions">
        <button type="button" className="button-outline" onClick={() => {
          try { storage.exportJson(lab, "quantdesk-deals.json"); setNotice("Deal backup downloaded."); }
          catch { setNotice("Export failed."); }
        }}><Download size={15} /> Export JSON</button>
        <button type="button" className="button-outline" onClick={() => file.current?.click()}><Upload size={15} /> Import JSON</button>
        <button type="button" className="button-outline" onClick={() => {
          setLab(initial); setRevision((old) => old + 1); setNotice(storage.reset() ? "Deal state reset." : "Deal state reset for this session.");
        }}><RotateCcw size={15} /> Reset</button>
        <input type="file" ref={file} accept=".json,application/json" hidden onChange={async (event) => {
          const input = event.currentTarget;
          const backup = input.files?.[0];
          input.value = "";
          if (!backup) return;
          try { setNotice(update(await storage.importJson(backup)) ? "Deal backup imported." : "Backup loaded for this session."); setRevision((old) => old + 1); }
          catch (error) { setNotice(error instanceof Error ? error.message : "Import failed."); }
        }} />
      </div><p role="status">{notice}</p>
    </section>}
    <RelatedToolsBar apps={apps} />
  </AppShell>;
}
