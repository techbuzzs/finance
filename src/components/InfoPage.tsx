import { Heart, Mail, UserRound, Coffee } from "lucide-react";
import { APP_CONFIG } from "../lib/appConfig";
import { httpsUrl } from "../lib/registry";
import { baseUrl } from "./Desk";

type Kind = "about" | "contact" | "support" | "coffee";
const copy: Record<Kind, {title:string; intro:string; icon:typeof Heart}> = {
  about: { title: "About this app", intro: `${APP_CONFIG.APP_NAME} is part of the solo-chassis app network: small, focused browser tools that run locally and work offline after installation.`, icon: UserRound },
  contact: { title: "Contact us", intro: "For feedback, corrections, accessibility issues or partnership requests, use the configured contact link below.", icon: Mail },
  support: { title: "Support", intro: "Support helps keep this app and the shared apps hub maintained. Payment links are optional and configurable per clone.", icon: Heart },
  coffee: { title: "Buy me a coffee", intro: "If this app saved you time, you can leave a small tip through the configured Buy Me a Coffee page.", icon: Coffee },
};

export default function InfoPage({ kind }: { kind: Kind }) {
  const item = copy[kind];
  const Icon = item.icon;
  const target = kind === "about" ? APP_CONFIG.ABOUT_URL : kind === "contact" ? APP_CONFIG.CONTACT_URL : kind === "coffee" ? APP_CONFIG.BUYMEACOFFEE_URL : APP_CONFIG.SUPPORT_URL;
  const url = httpsUrl(target);
  return <section className="qd-panel info-page">
    <div className="eyebrow"><Icon size={16} aria-hidden="true" /> {item.title}</div>
    <h1>{item.title}<span>.</span></h1>
    <p>{item.intro}</p>
    <div className="info-page__actions">
      {url && <a className="ui-btn-primary" href={url} target="_blank" rel="noreferrer">Open {kind === "coffee" ? "Buy Me a Coffee" : kind === "contact" ? "contact page" : kind}</a>}
      <a className="button-outline" href={baseUrl}>Back to Finance Workbench</a>
    </div>
    {!url && kind !== "about" && <p className="info-page__muted">This page is ready for clone-specific configuration through <code>VITE_{kind === "coffee" ? "BUYMEACOFFEE" : kind.toUpperCase()}_URL</code>.</p>}
  </section>;
}
