import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, readdir } from 'node:fs/promises';
import { build } from 'esbuild';

// Use an installed Playwright module without adding browser binaries to this app.
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const origin = process.env.PREVIEW_ORIGIN || 'http://127.0.0.1:4186';
const bundle = await build({entryPoints:['src/lib/catalog.ts'],bundle:true,platform:'node',format:'esm',write:false});
const {tools,displayResult} = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`);
const directories = await readdir('dist/tools',{withFileTypes:true});
assert.equal(directories.filter(d=>d.isDirectory()).length,tools.length);
for (const tool of tools) {
  const html=await readFile(`dist/tools/${tool.slug}/index.html`,'utf8');
  assert.ok(html.includes('<h1>') && html.includes('Worked example') && html.includes('rel="canonical"'),tool.slug);
  assert.ok(!html.includes('Result Undefined'),tool.slug);
}
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
  const context=await browser.newContext();
  const page=await context.newPage();
  const errors=[];
  let pasteChecks=0;
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(`${origin}/tools/`);
  await page.getByRole('searchbox').waitFor();
  assert.equal(await page.locator('.tool-card').count(),tools.length);
  await page.getByRole('searchbox').fill('implied volatility');
  assert.equal(await page.locator('.tool-card').count(),tools.filter(t=>[t.name,t.description,t.group].join(' ').toLowerCase().includes('implied volatility')).length);
  await page.locator('a[href$="/call-implied-volatility/"]').waitFor();
  await page.locator('a[href$="/put-implied-volatility/"]').waitFor();
  await page.getByRole('searchbox').fill('');
  await page.getByRole('combobox',{name:'Finance category'}).selectOption('Corporate finance');
  assert.equal(await page.locator('.tool-card').count(),tools.filter(t=>t.group==='Corporate finance').length);
  // Independent pages permit concurrent route checks without sharing form state.
  let nextRoute=0,completedRoutes=0;
  async function verifyRoute(page,tool) {
    await page.goto(`${origin}/tools/${tool.slug}/`);
    await page.getByRole('heading',{name:tool.name+'.',exact:true}).waitFor();
    await page.waitForFunction(()=>{
      const answer=document.querySelector('.valuation strong')?.textContent;
      return answer && !/Calculating|Preparing/.test(answer);
    });
    const answer=await page.locator('.valuation strong').textContent();
    assert.ok(answer && !/Undefined|Preparing|NaN|Infinity/.test(answer),tool.slug);
    assert.equal(answer,displayResult(tool.calculate(tool.fields.map(f=>f.initial)),tool.unit),tool.slug);
    assert.equal(await page.locator('input[type=number]').count(),tool.fields.length,tool.slug);
    if (tools.indexOf(tool)>=180) {
      const f=tool.fields[0];
      const changed=Math.min(f.max,Number((f.initial+f.step).toFixed(8)));
      const input=page.getByRole('spinbutton',{name:f.name,exact:true});
      await input.fill(String(changed)); await input.press('Enter');
      const values=tool.fields.map((f,i)=>i===0?Number(changed):f.initial);
      assert.equal(await page.locator('.valuation strong').textContent(),displayResult(tool.calculate(values),tool.unit),tool.slug+' edited');
      await page.getByRole('button',{name:'Reset',exact:true}).click();
      assert.equal(await input.inputValue(),String(f.initial),tool.slug+' reset');
    }
    for(const group of tool.pasteGroups??[]) {
      const values=tool.fields.map(f=>f.initial);
      values[group.start]=Number((values[group.start]+2*tool.fields[group.start].step).toFixed(8));
      const pasted=values.slice(group.start,group.start+group.count);
      const textarea=page.getByRole('textbox',{name:`Paste ${group.label}`,exact:true});
      await textarea.fill(pasted.join(',\n'));
      await page.getByRole('button',{name:`Apply ${group.label}`,exact:true}).click();
      assert.equal(await page.locator('.valuation strong').textContent(),displayResult(tool.calculate(values),tool.unit),tool.slug+' pasted');
      for(let i=0;i<group.count;i++) assert.equal(Number(await page.getByRole('spinbutton',{name:tool.fields[group.start+i].name,exact:true}).inputValue()),pasted[i]);
      await page.getByRole('button',{name:'Reset',exact:true}).click();
      assert.equal(await textarea.inputValue(),'');
      pasteChecks++;
    }
    completedRoutes++;
    if (completedRoutes%50===0) console.log(`Verified ${completedRoutes}/${tools.length} calculator routes.`);
  }
  await Promise.all(Array.from({length:4},async()=>{
    const routePage=await context.newPage();
    routePage.on('pageerror',error=>errors.push(error.message));
    try {while(nextRoute<tools.length){const tool=tools[nextRoute++];await verifyRoute(routePage,tool);}}
    finally {await routePage.close();}
  }));
  assert.equal(completedRoutes,tools.length);
  await page.goto(`${origin}/tools/count-hypergeometric-exact/`);
  const population=page.getByRole('spinbutton',{name:'Population size',exact:true});
  await population.fill('5');await population.press('Enter');
  await page.getByText('Undefined for these inputs',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Share Pricing Card'}).isDisabled(),true);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  assert.ok(!(await page.locator('.valuation strong').textContent()).includes('Undefined'));
  await page.goto(`${origin}/tools/three-asset-volatility/`);
  for(const [name,value] of [['Correlation 1–2','.9'],['Correlation 1–3','.9'],['Correlation 2–3','-.9']]) {
    const input=page.getByRole('spinbutton',{name,exact:true});await input.fill(value);await input.press('Enter');
  }
  await page.getByText('Undefined for these inputs',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Share Pricing Card'}).isDisabled(),true);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  assert.ok(!(await page.locator('.valuation strong').textContent()).includes('Undefined'));
  await page.goto(`${origin}/tools/cl-position-value/`);
  const lower=page.getByRole('spinbutton',{name:'Lower price',exact:true});
  await lower.fill('10'); await lower.press('Enter');
  await page.getByText('Undefined for these inputs',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Share Pricing Card'}).isDisabled(),true);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  assert.equal(await lower.inputValue(),'1');
  await page.goto(`${origin}/tools/series-moment-skewness/`);
  const before=await page.locator('.valuation strong').textContent();
  const pastedReturns=page.getByRole('textbox',{name:'Paste Monthly returns',exact:true});
  for(const bad of ['1 2 3','1 2 3 4 5 nope','1 2 3 4 5 -101']) {
    await pastedReturns.fill(bad); await page.getByRole('button',{name:'Apply Monthly returns',exact:true}).click();
    assert.equal(await page.locator('.valuation strong').textContent(),before,'Rejected paste must preserve values');
    assert.ok(/exactly|valid number|between/.test(await page.locator('.calculator-actions + p').textContent()));
  }
  await pastedReturns.fill('0 0 0 0 0 0');await page.getByRole('button',{name:'Apply Monthly returns',exact:true}).click();
  await page.getByText('Undefined for these inputs',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Share Pricing Card'}).isDisabled(),true);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  assert.equal(await page.locator('.valuation strong').textContent(),before);
  await page.goto(`${origin}/tools/bull-call-spread-expiry/`);
  const low=page.getByRole('spinbutton',{name:'Low strike',exact:true});
  await low.fill('110'); await low.press('Enter');
  await page.getByText('Undefined for these inputs',{exact:true}).waitFor();
  assert.equal(await page.getByRole('button',{name:'Share Pricing Card'}).isDisabled(),true);
  await page.getByRole('button',{name:'Reset',exact:true}).click();
  assert.equal(await low.inputValue(),'95');
  await page.setViewportSize({width:390,height:844});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), 'Mobile overflow');
  await page.goto(`${origin}/tools/call-implied-volatility/`);
  await page.getByRole('spinbutton',{name:'Observed premium'}).fill('10.45');
  await page.getByRole('spinbutton',{name:'Observed premium'}).press('Enter');
  assert.ok(!(await page.locator('.valuation strong').textContent()).includes('Undefined'));
  await page.evaluate(()=>navigator.serviceWorker.ready);
  await page.reload();
  await page.waitForFunction(()=>Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  await page.goto(`${origin}/tools/series-mean/`);
  await page.getByRole('heading',{name:'Arithmetic mean return.',exact:true}).waitFor();
  await page.getByRole('textbox',{name:'Paste Monthly returns',exact:true}).fill('1, 2, 3, 4, 5, 6');
  await page.getByRole('button',{name:'Apply Monthly returns',exact:true}).click();
  assert.equal(await page.locator('.valuation strong').textContent(),displayResult(3.5,'%'));
  await page.goto(`${origin}/tools/curve-svensson-discount-factor/`);
  await page.getByRole('heading',{name:'Svensson curve discount factor.',exact:true}).waitFor();
  const tenor=page.getByRole('spinbutton',{name:'Maturity years',exact:true});
  await tenor.fill('6');await tenor.press('Enter');
  const curveTool=tools.find(t=>t.slug==='curve-svensson-discount-factor');
  const curveValues=curveTool.fields.map((f,i)=>i===0?6:f.initial);
  assert.equal(await page.locator('.valuation strong').textContent(),displayResult(curveTool.calculate(curveValues),curveTool.unit));
  assert.ok(!(await page.locator('.valuation strong').textContent()).includes('Undefined'));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'New tool mobile overflow');
  for(const slug of ['schedule-indexed-principal-price','count-negative-binomial-excess']) {
    const tool=tools.find(t=>t.slug===slug);
    await page.goto(`${origin}/tools/${slug}/`);
    await page.getByRole('heading',{name:tool.name+'.',exact:true}).waitFor();
    const input=page.getByRole('spinbutton',{name:tool.fields[0].name,exact:true});
    const values=tool.fields.map(f=>f.initial);values[0]+=tool.fields[0].step;
    await input.fill(String(values[0]));await input.press('Enter');
    assert.equal(await page.locator('.valuation strong').textContent(),displayResult(tool.calculate(values),tool.unit));
    for(const width of [390,320]) {
      await page.setViewportSize({width,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Final batch mobile overflow '+slug);
    }
  }
  if(process.env.SMOKE_SCREENSHOT) await page.screenshot({path:process.env.SMOKE_SCREENSHOT,fullPage:true});
  assert.deepEqual(errors,[]);
  console.log(`PASS: ${tools.length} static pages and hydrated routes, ${tools.length-180} edit/reset checks, ${pasteChecks} paste/reset groups, malformed paste rejection, search/filter, invalid input/reset, mobile layout, offline calculation, zero page errors.`);
} finally { await browser.close(); }
