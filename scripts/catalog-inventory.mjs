import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
const result=await build({entryPoints:['src/lib/catalog.ts'],bundle:true,platform:'node',format:'esm',write:false});
const {tools,groups,displayResult}=await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
const escape=value=>String(value).replaceAll('|','\\|').replaceAll('\n',' ');
const body=['# Implemented calculator inventory','',`Generated from the executable catalog: **${tools.length} calculators**, **${1000-tools.length} remaining** toward 1,000. Regenerate with \`npm run docs:catalog\`. These are implemented definitions, not a proposed backlog.`, '',
  ...groups.flatMap(group=>{const rows=tools.filter(t=>t.group===group);return [`## ${group} (${rows.length})`,'','| Calculator | Stable route | Default result |','| --- | --- | --- |',...rows.map(t=>`| ${escape(t.name)} | /tools/${t.slug}/ | ${escape(displayResult(t.calculate(t.fields.map(f=>f.initial)),t.unit))} |`),''];})];
await writeFile('docs/catalog-inventory.md',body.join('\n'));
console.log(`Generated inventory for ${tools.length} calculators.`);
