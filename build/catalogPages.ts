import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Plugin } from "vite";
import { displayResult, groups, siblingTools, tools } from "../src/lib/catalog";

const primary = "https://finance.004044.xyz";
const escape = (value: string) => value.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

export function catalogPages(base: string): Plugin {
  let output: string;
  return {
    name: "quantdesk-static-catalog",
    apply: "build",
    configResolved(config) { output = resolve(config.root, config.build.outDir); },
    closeBundle: {
      order: "pre",
      sequential: true,
      handler() {
        const template = readFileSync(join(output, "index.html"), "utf8");
        function page(path: string, title: string, description: string, body: string) {
          const destination = join(output, path);
          const url = primary + "/" + path;
          const html = template.replace(/<title>[^<]*<\/title>/, () => "<title>" + escape(title) + "</title>")
            .replace(/(<meta name="description" content=")[^"]*/, (_, prefix: string) => prefix + escape(description))
            .replace(/(<meta property="og:description" content=")[^"]*/, (_, prefix: string) => prefix + escape(description))
            .replace(/(<meta property="og:title" content=")[^"]*/, (_, prefix: string) => prefix + escape(title))
            .replace(/(<meta property="og:url" content=")[^"]*/, (_, prefix: string) => prefix + url)
            .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix: string) => prefix + url)
            .replace('<div id="root"></div>', () => '<div id="root"><main class="frame workspace">' + body + '</main></div>');
          mkdirSync(destination, { recursive: true });
          writeFileSync(join(destination, "index.html"), html);
        }

        page("tools/", "Finance Calculators | Finance Workbench", "Browse finance and risk calculators, with pricing formulae and worked examples.",
          "<h1>Finance calculators</h1>" + groups.map((group) => "<section><h2>" + escape(group) + "</h2><ul>" +
            tools.filter((tool) => tool.group === group).map((tool) => '<li><a href="' + base + "tools/" + tool.slug + '/">' + escape(tool.name) +
              "</a> · " + escape(tool.description) + "</li>").join("") + "</ul></section>").join(""));
        page("about/", "About | Finance Workbench", "About this solo-chassis finance app.", "<h1>About this app.</h1><p>Finance Workbench is part of the solo-chassis app network: focused browser tools that run locally and work offline after installation.</p>");
        page("support/", "Support | Finance Workbench", "Support this app.", "<h1>Support.</h1><p>Support helps keep this app and the shared apps hub maintained.</p><p><a href=\"https://buymeacoffee.com/tilak1\">Open support page</a></p>");
        page("buymeacoffee/", "Buy Me a Coffee | Finance Workbench", "Support Finance Workbench through Buy Me a Coffee.", "<h1>Buy me a coffee.</h1><p>If this app saved you time, you can leave a small tip.</p><p><a href=\"https://buymeacoffee.com/tilak1\">Open Buy Me a Coffee</a></p>");
        page("contact/", "Contact | Finance Workbench", "Contact the Finance Workbench maintainer.", "<h1>Contact us.</h1><p>For feedback, corrections, accessibility issues or partnership requests, configure a contact URL for this clone.</p>");
        for (const tool of tools) {
          const defaults = tool.fields.map((entry) => entry.initial);
          const data = tool.fields.map((entry) => "<li>" + escape(entry.name) + " · " + entry.initial + "</li>").join("");
          const focus = tool.fields[0];
          const samples = [0.9, 1, 1.1].map((scale) => Math.min(focus.max, Math.max(focus.min, Math.round(focus.initial * scale / focus.step) * focus.step)));
          const sensitivity = samples.map((value) => "<tr><td>" + value + "</td><td>" +
            escape(displayResult(tool.calculate([value, ...defaults.slice(1)]), tool.unit)) + "</td></tr>").join("");
          const siblings = siblingTools(tool).map((item) => '<li><a href="' + base + "tools/" + item.slug + '/">' + escape(item.name) + "</a></li>").join("");
          page("tools/" + tool.slug + "/", tool.name + " | Finance Workbench", tool.description,
            "<h1>" + escape(tool.name) + "</h1><p>" + escape(tool.description) + "</p><h2>Formula</h2><p>" + escape(tool.formula) +
            "</p><h2>Worked example</h2><ul>" + data + "</ul><p>Result " + escape(displayResult(tool.calculate(defaults), tool.unit)) +
            "</p><h2>Sensitivity</h2><table><thead><tr><th>" + escape(focus.name) + "</th><th>Result</th></tr></thead><tbody>" +
            sensitivity + "</tbody></table><h2>Related calculators</h2><ul>" + siblings + "</ul>");
        }
      },
    },
  };
}
