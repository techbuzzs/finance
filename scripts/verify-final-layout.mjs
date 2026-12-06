import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.PREVIEW_ORIGIN||'http://127.0.0.1:4186';
const browser=await chromium.launch({channel:'msedge',headless:true});
try {
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const width of [1280,390,320]) {
  await page.setViewportSize({width,height:844});
  await page.goto(`${origin}/tools/count-negative-binomial-excess/`);
  await page.locator('input[type=number]').first().waitFor();
  assert.equal(await page.locator('.skip-link').evaluate(e=>getComputedStyle(e).clipPath),'inset(50%)');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator('.skip-link').evaluate(e=>document.activeElement===e),true);
  assert.equal(await page.locator('.skip-link').evaluate(e=>getComputedStyle(e).clipPath),'none');
  await page.keyboard.press('Enter');
  assert.ok(page.url().endsWith('#workspace'));
  await page.locator('input[type=number]').first().focus();
  assert.equal(await page.locator('.skip-link').evaluate(e=>getComputedStyle(e).clipPath),'inset(50%)');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 if(process.env.SMOKE_SCREENSHOT)await page.screenshot({path:process.env.SMOKE_SCREENSHOT,fullPage:true});
 assert.deepEqual(errors,[]);
 console.log('PASS: skip-link hidden/unhidden on keyboard focus, workspace navigation, and layout at 1280/390/320px; zero page errors.');
}finally{await browser.close();}
