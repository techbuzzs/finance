import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.PREVIEW_ORIGIN||'http://127.0.0.1:4186';
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
  const page=await browser.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const width of [1280,390,320]) for(const slug of ['series-mean','paired-beta','cashflows-npv']) {
    await page.setViewportSize({width,height:900});
    await page.goto(`${origin}/tools/${slug}/`);
    await page.locator('textarea').first().waitFor();
    const layout=await page.evaluate(()=>({
      width:innerWidth,scroll:document.documentElement.scrollWidth,
      groups:[...document.querySelectorAll('.calculator-field > button')].map(button=>{
        const b=button.getBoundingClientRect(),p=button.parentElement.getBoundingClientRect();
        return {left:b.left,right:b.right,parentLeft:p.left,parentRight:p.right};
      }),
    }));
    assert.ok(layout.scroll<=layout.width,`${slug}: ${width}px page overflow`);
    for(const box of layout.groups)assert.ok(box.left>=box.parentLeft-1&&box.right<=box.parentRight+1,`${slug}: ${width}px button overflow`);
  }
  if(process.env.LAYOUT_SCREENSHOT)await page.screenshot({path:process.env.LAYOUT_SCREENSHOT,fullPage:true});
  assert.deepEqual(errors,[]);
  console.log('PASS: all three sequence layouts at 1280, 390 and 320px; paste buttons stay inside panels; zero page errors.');
}finally{await browser.close();}
