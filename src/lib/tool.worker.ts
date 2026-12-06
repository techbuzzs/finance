import { tools } from "./catalog";
self.addEventListener("message", (event: MessageEvent<{ slug: string; values: number[][]; revision: number }>) => {
  const { slug, values, revision } = event.data;
  const tool = tools.find((entry) => entry.slug === slug);
  if (tool) self.postMessage({ revision, results: values.map(tool.calculate) });
});
