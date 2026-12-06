import { useState } from "react";
import { Grid2X2, Heart, Shuffle } from "lucide-react";
import SupportModal, { Modal } from "./SupportModal";
import { hubUrl } from "../lib/registry";
import { APP_CONFIG } from "../lib/appConfig";
import { tools } from "../lib/catalog";

export default function NetworkFooter() {
  const [dialog, setDialog] = useState<"support" | "legal" | null>(null);
  const local = (path: string) => import.meta.env.BASE_URL + path;
  const close = () => setDialog(null);

  function randomApp() {
    const tool = tools[Math.floor(Math.random() * tools.length)];
    if (tool) window.location.assign(local("tools/" + tool.slug + "/"));
  }

  return (
    <footer className="network-footer">
      <div className="frame network-footer__inner">
        <a className="network-footer__hub" href={hubUrl}><Grid2X2 size={17} aria-hidden="true" /> More free tools</a>
        <div className="network-footer__actions">
          <button type="button" onClick={randomApp} title="Open a random Finance Workbench tool">
            <Shuffle size={16} aria-hidden="true" /> Random app
          </button>
          <a href={APP_CONFIG.SUPPORT_URL || local("support/")}><Heart size={16} aria-hidden="true" /> Support</a>
          <a href={APP_CONFIG.BUYMEACOFFEE_URL || local("buymeacoffee/")}><Heart size={16} aria-hidden="true" /> Buy me a coffee</a>
          <a href={APP_CONFIG.CONTACT_URL || local("contact/")}>Contact us</a>
          <a href={APP_CONFIG.ABOUT_URL || local("about/")}>About</a>
          <button type="button" onClick={() => setDialog("legal")}>Terms & privacy</button>
        </div>
      </div>
      {dialog === "support" && <SupportModal onClose={close} />}
      {dialog === "legal" && (
        <Modal title="Terms & privacy" onClose={close}>
          <ul className="legal">
            <li>The tool is provided as-is. Check its results before relying on them.</li>
            <li>Your plan, theme, and sound preferences are stored in this browser.</li>
            <li>JSON backup files are read on your device and can be moved between devices manually.</li>
            <li>Production builds may send basic usage events and a referring domain. Plan contents are never included.</li>
            <li>External support providers handle their own payments and privacy terms.</li>
          </ul>
        </Modal>
      )}
    </footer>
  );
}
