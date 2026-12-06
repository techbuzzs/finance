export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;
export type Theme = keyof typeof themes;
const configuredEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
export const APP_CONFIG = {
  APP_ID: "11",
  APP_SLUG: "quantdesk",
  APP_NAME: "Finance Workbench",
  APP_SHORT_NAME: "Finance Workbench",
  APP_TAGLINE: "Interactive visual pricing and risk workbench for FX, Vanilla/Exotic Options, IRS, XCCY Swaps, and European/Bermudan Swaptions.",
  CATEGORY: "finance",
  DEFAULT_THEME: "editorial-warm" as Theme,
  HUB_URL: configuredEnv.VITE_HUB_URL?.trim() || "https://apps.004044.xyz",
  SUPPORT_URL: configuredEnv.VITE_SUPPORT_URL?.trim() || "",
  CONTACT_URL: configuredEnv.VITE_CONTACT_URL?.trim() || "",
  ABOUT_URL: configuredEnv.VITE_ABOUT_URL?.trim() || "",
  BUYMEACOFFEE_URL: configuredEnv.VITE_BUYMEACOFFEE_URL?.trim() || "https://buymeacoffee.com/tilak1",
};
