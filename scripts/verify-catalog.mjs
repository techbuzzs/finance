import assert from 'node:assert/strict';
import { build } from 'esbuild';
import {readFile} from 'node:fs/promises';
import { expectedDefaults, acceleratedLoanSavings } from './batch-three-benchmarks.mjs';
import { expectedFourth, referencePayoffs, integratedValue } from './batch-four-benchmarks.mjs';

const bundled = await build({ entryPoints: ['src/lib/catalog.ts'], bundle: true, platform: 'node', format: 'esm', write: false });
const { tools, groups } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`);
const bySlug = new Map(tools.map(t => [t.slug,t]));
const calc = (slug, values) => {
  assert.ok(bySlug.has(slug), slug);
  return bySlug.get(slug).calculate(values);
};
let assertions = 0;
function near(actual, expected, tolerance = 1e-7) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual-expected) <= tolerance*Math.max(1,Math.abs(expected)), `${actual} ≠ ${expected}`);
  assertions++;
}
function invalid(slug, values) { assert.ok(Number.isNaN(calc(slug,values)), slug); assertions++; }
assert.equal(tools.length,1000);
assert.equal(bySlug.size,tools.length);
assert.equal(groups.length,10);
for (const tool of tools) {
  assert.match(tool.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(tool.name && tool.description && tool.formula && tool.fields.length);
  assert.equal(new Set(tool.fields.map(f=>f.name)).size,tool.fields.length,tool.slug);
  for (const f of tool.fields) assert.ok(f.initial>=f.min && f.initial<=f.max && f.step>0,tool.slug);
  assert.ok(Number.isFinite(tool.calculate(tool.fields.map(f=>f.initial))), `Default ${tool.slug}`);
}
// Each new field at both endpoints: unsupported domains may be NaN, never Infinity or thrown errors.
for (const tool of tools.slice(80)) {
  const defaults = tool.fields.map(f=>f.initial);
  for (let i=0;i<defaults.length;i++) for (const edge of [tool.fields[i].min,tool.fields[i].max]) {
    const values = [...defaults]; values[i]=edge;
    const result=tool.calculate(values);
    assert.ok(Number.isFinite(result)||Number.isNaN(result),`Overflow ${tool.slug} field ${i}`);
    assertions++;
  }
}
// Independently published standard zero-dividend BSM benchmark.
near(calc('call-implied-volatility',[100,100,1,5,0,10.450583572]),20,2e-5);
near(calc('put-implied-volatility',[100,100,1,5,0,5.573526022]),20,2e-5);
invalid('call-implied-volatility',[100,100,1,5,0,101]);
invalid('put-implied-volatility',[100,100,1,5,0,100]);
invalid('call-implied-volatility',[100,100,1,5,0,1]);
near(calc('option-gamma',[100,100,20,1,5,0]),.01876201735);
near(calc('call-rho',[100,100,20,1,5,0])-calc('put-rho',[100,100,20,1,5,0]),Math.exp(-.05));
near(calc('call-theta',[100,100,20,1,5,0])-calc('put-theta',[100,100,20,1,5,0]),-5*Math.exp(-.05)/365);
for(const s of [0,85,95,100,105,115,200]) {
  near(calc('long-call-expiry',[s,100,8])-calc('long-put-expiry',[s,100,8]),s-100);
  near(calc('bull-call-spread-expiry',[s,95,105,4])+calc('bear-put-spread-expiry',[s,95,105,6]),0);
  assert.ok(calc('iron-condor-expiry',[s,85,95,105,115,4])>=-6);
}
near(calc('call-butterfly-expiry',[100,100,10,3]),7);
invalid('iron-condor-expiry',[100,95,85,105,115,4]);
invalid('bull-call-spread-expiry',[100,105,95,4]);
near(calc('bond-yield-to-maturity',[1000,5,10,2,1000]),5);
near(calc('bond-yield-to-maturity',[1000,0,2,1,1000/1.1**2]),10);
near(calc('bond-yield-to-maturity',[1000,0,2,1,1000/.98**2]),-2);
near(calc('bond-effective-duration',[100,101,99,20]),5);
near(calc('bond-effective-convexity',[100,101.02,99.02,20]),100);
for (const r of [0,6,25]) for(const k of [0,1,24,120]) {
  const args=[100000,r,120,k];
  const balance=calc('loan-outstanding-balance',args);
  near(balance+calc('loan-principal-repaid',args),100000);
  if (k===120) near(balance,0);
  if (r===0) near(calc('loan-interest-paid-to-date',args),0);
}
invalid('loan-outstanding-balance',[100000,6,120,121]);
near(calc('growing-annuity-present-value',[100,5,5,10]),1000/1.05);
near(calc('loan-affordable-principal',[1000,0,120]),120000);
near(calc('annuity-due-future-value',[1000,0,120]),120000);
near(calc('minimum-variance-weight',[20,10,0]),20);
invalid('minimum-variance-weight',[10,10,1]);
invalid('drawdown-percentage',[100,110]);
near(calc('discount-implied-forward',[1,2,.96,.9]),100*(.96/.9-1));
invalid('discount-implied-forward',[2,1,.96,.9]);
near(calc('risky-zero-bond-pv',[1000,5,2,100,3]),1000*Math.exp(-.15));
near(calc('cds-flat-spread',[2,40]),120);
near(calc('fx-forward-mark-to-market',[100000,1.1,1.1,.96]),0);
near(calc('break-even-sale-price',[100,1,1]),101/.99);
invalid('tax-equivalent-yield',[4,100]);
invalid('break-even-unit-sales',[1000,20,20]);
near(calc('long-margin-call-price',[5000,100,25]),5000/75);
for(const input of [0,.1,1,10,100]) {
  const out=calc('constant-product-swap-output',[100,200000,input,.3]);
  near(calc('constant-product-required-input',[100,200000,out,.3]),input);
  assert.ok(out>=0 && out<200000);
}
invalid('constant-product-required-input',[100,200000,200000,.3]);
near(calc('crypto-collateral-health-factor',[12500,80,10000]),1);
near(calc('network-transaction-fee',[21000,20,3000]),1.26);
// Every tool added in batch three has a benchmark, independently from metadata/default finiteness.
assert.equal(Object.keys(expectedDefaults).length,120);
assert.deepEqual(new Set(Object.keys(expectedDefaults)),new Set(tools.slice(180,300).map(t=>t.slug)));
for (const tool of tools.slice(180,300)) {
  for(const f of tool.fields) {
    const ticks=(f.initial-f.min)/f.step;
    assert.ok(Math.abs(ticks-Math.round(ticks))<.001,tool.slug+' default must align with input step');
  }
  try { near(tool.calculate(tool.fields.map(f=>f.initial)),expectedDefaults[tool.slug]); }
  catch(error) { throw new Error(`Benchmark failed: ${tool.slug}`,{cause:error}); }
}
for(const r of [0,3,12,25]) for(const n of [1,12,60]) for(const extra of [0,10,1000,100000]) {
  near(calc('loan-extra-payment-interest-savings',[10000,r,n,extra]),acceleratedLoanSavings(10000,r/1200,n,extra));
}
for (const r of [-50,0,5,50]) {
  const monthly=calc('annual-to-monthly-effective',[r]);
  near(calc('monthly-to-annual-effective',[monthly]),r);
  const cont=calc('simple-rate-to-continuous',[r,.25]);
  near(calc('continuous-rate-to-simple',[cont,.25]),r);
}
for(const r of [0,3,8]) {
  near(calc('escalating-deposit-future-value',[1000,r,r,5]),5000*(1+r/100)**4);
  near(calc('interest-only-payment',[120000,r]),100*r);
}
near(calc('loan-payoff-months',[10000,0,1000]),10);
near(calc('loan-extra-payment-interest-savings',[10000,0,24,100]),0);
near(calc('retirement-withdrawal-years',[1000000,0,50000]),20);
near(calc('discounted-payback-constant',[10000,2000,0]),5);
near(calc('property-net-operating-income',[24000,100,0,6000]),-6000);
near(calc('fx-partially-hedged-proceeds',[10000,100,1.15,1.1]),11500);
near(calc('fx-partially-hedged-proceeds',[10000,0,1.15,1.1]),11000);
near(calc('two-asset-risk-contribution',[100,20,10,.5]),100);
near(calc('two-asset-risk-contribution',[0,20,10,.5]),0);
near(calc('marginal-default-probability',[2,0,5]),100*(1-Math.exp(-.1)));
near(calc('credit-unexpected-loss-single',[100000,100,0]),0);
near(calc('consecutive-loss-drawdown',[100,10]),100);
near(calc('loss-streak-probability',[100,10]),0);
for(const [slug,inputs] of [
  ['loan-payoff-months',[10000,12,100]],
  ['retirement-withdrawal-years',[1000000,4,40000]],
  ['refinance-break-even',[1000,100,100]],
  ['blended-loan-interest-rate',[0,5,0,6]],
  ['bond-target-duration-weight',[5,5,5]],
  ['bond-portfolio-duration',[0,5,0,6]],
  ['break-even-win-probability',[0,0]],
  ['risk-reward-target',[100,110,3]],
  ['correlation-from-covariance',[1,.2,.1]],
  ['diversification-ratio',[50,20,20,-1]],
  ['two-asset-risk-contribution',[50,20,20,-1]],
  ['fx-bid-ask-spread-bps',[1.2,1.1]],
  ['fx-round-trip-spread-loss',[10000,1.2,1.1]],
  ['fx-forward-simple-rates',[1.2,5,-50,3]],
  ['fx-forward-points-to-outright',[1,-10000,.0001]],
  ['continuous-forward-from-zero-rates',[4,2,5,1]],
  ['marginal-default-probability',[2,2,1]],
]) invalid(slug,inputs);
assert.equal(Object.keys(expectedFourth).length,120);
assert.deepEqual(new Set(Object.keys(expectedFourth)),new Set(tools.slice(300,420).map(t=>t.slug)));
for(const tool of tools.slice(300)) for(const f of tool.fields) {
  const ticks=(f.initial-f.min)/f.step;
  assert.ok(Math.abs(ticks-Math.round(ticks))<.001,tool.slug+' initial step');
}
for(const tool of tools.slice(300,420)) {
  try { near(tool.calculate(tool.fields.map(f=>f.initial)),expectedFourth[tool.slug]); }
  catch(error) {throw new Error('Fourth-batch benchmark: '+tool.slug,{cause:error});}
}
for(const [family,payoff] of Object.entries(referencePayoffs)) {
  const center=integratedValue(payoff), up=integratedValue(payoff,100.1), down=integratedValue(payoff,99.9);
  const inputs=[100,100,10,20,1,5,2];
  // Existing BSM uses a ~7.5e-8 absolute CDF approximation. Across four signed legs,
  // allow 0.0001 currency units at these 100-spot fixtures, not a percentage price tolerance.
  near(calc(`model-${family}-pv`,inputs),center,1e-4/Math.max(1,Math.abs(center)));
  near(calc(`model-${family}-delta`,inputs),(up-down)/.2,2e-5);
  near(calc(`model-${family}-gamma`,inputs),(up+down-2*center)/.01,2e-5);
}
for(const price of [.5,1,4,9,12]) {
  const x=calc('cl-token-zero-amount',[1000,price,1,9]);
  const y=calc('cl-token-one-amount',[1000,price,1,9]);
  near(calc('cl-position-value',[1000,price,1,9]),x*price+y);
  assert.ok(x>=0&&y>=0);
  if(price<=1) near(y,0);
  if(price>=9) near(x,0);
}
near(calc('cl-token-zero-amount',[1000,1,1,9]),2000/3);
near(calc('cl-token-one-amount',[1000,9,1,9]),2000);
near(calc('cl-balanced-liquidity',[1000/6,1000,4,1,9]),1000);
near(calc('defi-kink-borrow-rate',[80,80,2,10,100]),10);
near(calc('defi-kink-borrow-rate',[0,80,2,10,100]),2);
near(calc('defi-kink-borrow-rate',[100,80,2,10,100]),30);
near(calc('token-vesting-released',[10000,11,48,12]),0);
near(calc('token-vesting-released',[10000,12,48,12]),2500);
near(calc('token-vesting-released',[10000,60,48,12]),10000);
near(calc('project-level-cashflow-npv',[10000,2000,0,5]),0);
near(calc('project-after-tax-salvage',[1000,2000,25]),1250);
for(const life of [1,2,5,10]) {
  let sum=0;
  for(let year=1;year<=life;year++) sum+=calc('depreciation-sum-years-digits',[10000,1000,life,year]);
  near(sum,9000);
  near(calc('depreciation-book-value',[10000,1000,life,life+1]),1000);
}
near(calc('risk-two-scenario-pnl-deviation',[0,1000,-200]),0);
near(calc('insurance-deductible-payout',[1000,2000,10000]),0);
near(calc('insurance-coinsurance-payout',[100000,1000,80,10000]),10000);
near(calc('probability-at-least-one-default',[100,10]),100);
near(calc('poisson-no-event-probability',[0,1]),100);
near(calc('poisson-exactly-one-event',[0,1]),0);
for(const [slug,values] of [
  ['cl-position-value',[1000,4,9,1]],['cl-liquidity-from-token-zero',[100,9,1,9]],
  ['cl-liquidity-from-token-one',[100,1,1,9]],['cl-balanced-liquidity',[100,100,4,9,1]],
  ['defi-borrow-utilization',[0,0]],['defi-kink-borrow-rate',[50,100,2,10,100]],
  ['amm-lp-redemption-value',[100000,1001,1000]],['token-vesting-released',[10000,20,12,24]],
  ['saas-net-revenue-retention',[100,10,80,30]],['saas-gross-revenue-retention',[100,80,30]],
  ['saas-logo-churn',[101,100]],['saas-discounted-customer-ltv',[40,0,0]],
  ['business-discount-volume-hurdle',[50,30,40]],['business-margin-target-price',[40,100]],
  ['project-npv-break-even-revenue',[10000,2000,2000,100,5,5]],
  ['depreciation-straight-line',[1000,2000,5]],['depreciation-double-declining',[1000,100,5,6]],
  ['depreciation-units-production',[10000,1000,10001,10000]],['insurance-loaded-premium',[100,20,100]],
  ['risk-coefficient-of-variation',[20,0]],['model-call-condor-pv',[100,10,10,20,1,5,2]],
]) invalid(slug,values);
const fifth=JSON.parse(await readFile(new URL('./batch-five-fixtures.json',import.meta.url),'utf8'));
assert.equal(Object.keys(fifth).length,150);
assert.deepEqual(new Set(Object.keys(fifth)),new Set(tools.slice(450,600).map(t=>t.slug)));
for(const tool of tools.slice(450,600)) {
  const expected=fifth[tool.slug];
  try {near(tool.calculate(tool.fields.map(f=>f.initial)),expected,tool.slug.startsWith('forward-')?2e-5/Math.max(1,Math.abs(expected)):1e-7);}
  catch(error){throw new Error('Fifth-batch benchmark: '+tool.slug,{cause:error});}
}
const parserBuild=await build({entryPoints:['src/lib/vectorInput.ts'],bundle:true,platform:'node',format:'esm',write:false});
const {parseVector}=await import(`data:text/javascript;base64,${Buffer.from(parserBuild.outputFiles[0].text).toString('base64')}`);
for(const tool of tools.filter(t=>t.pasteGroups)) for(const group of tool.pasteGroups) {
  assert.ok(group.start>=0&&group.count===6&&group.start+group.count<=tool.fields.length);
  const fields=tool.fields.slice(group.start,group.start+group.count);
  const result=parseVector(fields.map(f=>f.initial).join(',\n'),fields);
  assert.deepEqual(result,{values:fields.map(f=>f.initial)},tool.slug);
  assertions++;
}
const inputFields=bySlug.get('series-mean').fields;
assert.deepEqual(parseVector('1, 2; 3\n4\t5 6',inputFields),{values:[1,2,3,4,5,6]});assertions++;
assert.deepEqual(parseVector('1e1 -2 .3 4. 5 6',inputFields),{values:[10,-2,.3,4,5,6]});assertions++;
for(const bad of ['', '1 2 3','1 2 3 4 5 6 7','1 2 3 4 5 nope','1 2 3 4 5 Infinity','1 2 3 4 5 0x10','1 2 3 4 5 -101','1 2 3 4 5 1001','x'.repeat(5001)]) {
  assert.ok('error' in parseVector(bad,inputFields));assertions++;
}
near(calc('series-sample-volatility',[1,1,1,1,1,1]),0);
near(calc('series-maximum-drawdown',[10,10,10,10,10,10]),0);
near(calc('series-maximum-drawdown',[-100,10,10,10,10,10]),100);
near(calc('series-longest-winning-streak',[1,1,0,1,1,1]),3);
near(calc('series-longest-losing-streak',[-1,-1,0,-1,-1,-1]),3);
near(calc('paired-beta',[1,2,3,4,5,6,1,2,3,4,5,6]),1);
near(calc('paired-correlation',[1,2,3,4,5,6,6,5,4,3,2,1]),-1);
near(calc('paired-alpha',[1,2,3,4,5,6,1,2,3,4,5,6]),0);
near(calc('cashflows-irr',[-1000,0,0,0,0,1000]),0);
near(calc('cashflows-irr',[-1000,0,0,0,0,500]),100*(.5**.2-1));
near(calc('cashflows-npv',[0,-1000,250,250,250,250,250]),250);
near(calc('cashflows-simple-payback',[-1000,250,250,250,250,250]),4);
near(calc('cashflows-discounted-payback',[0,-1000,250,250,250,250,250]),4);
for(const [slug,args] of [
  ['series-moment-skewness',[1,1,1,1,1,1]],['series-excess-kurtosis',[1,1,1,1,1,1]],
  ['series-average-negative-month',[1,2,3,4,5,6]],['series-average-positive-month',[-1,-2,-3,-4,-5,-6]],
  ['series-calmar-ratio',[1,2,3,4,5,6]],['paired-beta',[1,2,3,4,5,6,1,1,1,1,1,1]],
  ['paired-information-ratio',[1,2,3,4,5,6,1,2,3,4,5,6]],
  ['cashflows-irr',[-1000,250,-250,250,250,250]],['cashflows-simple-payback',[-1000,10,10,10,10,10]],
  ['cashflows-receipt-duration',[10,-1000,0,0,0,0,0]],
  ['option-gamma-hedge-contracts',[100,0]],['tax-gross-dividend-target',[100,100]],
  ['retirement-delay-break-even',[20000,20000,3]],['bond-collared-floating-coupon',[100000,4,100,6,2,.25]],
  ['bond-amortizing-remaining-face',[100000,20,21]],
])invalid(slug,args);
for(const model of ['black','normal']) for(const forward of (model==='black'?[80,100,120]:[-10,0,100])) {
  const args=[forward,model==='black'?100:0,model==='black'?20:5,1,5];
  const call=calc(`forward-${model}-call-value`,args),put=calc(`forward-${model}-put-value`,args);
  near(call-put,Math.exp(-.05)*(args[0]-args[1]),1e-6);
  near(calc(`forward-${model}-call-delta`,args)-calc(`forward-${model}-put-delta`,args),Math.exp(-.05),1e-6);
  const bump=.01,up=[...args],down=[...args];up[0]+=bump;down[0]-=bump;
  near(calc(`forward-${model}-gamma`,args),(calc(`forward-${model}-call-delta`,up)-calc(`forward-${model}-call-delta`,down))/(2*bump),2e-5);
  const volUp=[...args],volDown=[...args];volUp[2]+=.001;volDown[2]-=.001;
  near(calc(`forward-${model}-vega`,args),(calc(`forward-${model}-call-value`,volUp)-calc(`forward-${model}-call-value`,volDown))/.002,2e-5);
}
const sixth=JSON.parse(await readFile(new URL('./batch-six-fixtures.json',import.meta.url),'utf8'));
assert.equal(Object.keys(sixth).length,150);
assert.deepEqual(new Set(Object.keys(sixth)),new Set(tools.slice(600,750).map(t=>t.slug)));
for(const tool of tools.slice(600,750)) {
  const expected=sixth[tool.slug];
  try {near(tool.calculate(tool.fields.map(f=>f.initial)),expected,tools.indexOf(tool)>=730?1e-4/Math.max(1,Math.abs(expected)):1e-7);}
  catch(error){throw new Error('Sixth-batch fixture: '+tool.slug,{cause:error});}
  for(const f of tool.fields){const ticks=(f.initial-f.min)/f.step;assert.ok(Math.abs(ticks-Math.round(ticks))<.001,tool.slug+' default step');}
}
for(const shape of ['linear-zero','quadratic-zero','exponential-zero','nelson-siegel','svensson']) {
  const name=`curve-${shape}`,tool=bySlug.get(name+'-discount-factor'),v=tool.fields.map(f=>f.initial),h=.0001;
  const up=[...v],down=[...v];up[0]+=h;down[0]-=h;
  near(calc(name+'-instantaneous-forward',v),-100*(Math.log(calc(name+'-discount-factor',up))-Math.log(calc(name+'-discount-factor',down)))/(2*h),1e-7);
  let annuity=0;for(let i=1;i<=v[0];i++)annuity+=calc(name+'-discount-factor',[i,...v.slice(1)]);
  near(calc(name+'-annual-par-coupon',v)/100*annuity+calc(name+'-discount-factor',v),1);
}
for(const t of [.01,1,5,50]) {
  near(calc('curve-nelson-siegel-zero-rate',[t,4,0,0,2]),4);
  near(calc('curve-svensson-zero-rate',[t,4,-2,1,2,0,5]),calc('curve-nelson-siegel-zero-rate',[t,4,-2,1,2]));
}
invalid('curve-linear-zero-annual-par-coupon',[2.5,3,.2]);
const portfolioBundle=await build({entryPoints:['src/lib/portfolioThree.ts'],bundle:true,platform:'node',format:'esm',write:false});
const pk=await import(`data:text/javascript;base64,${Buffer.from(portfolioBundle.outputFiles[0].text).toString('base64')}`);
for(const inputs of [[20,15,10,0,0,0],[20,15,10,.8,.3,.2],[20,15,10,-.4,-.4,-.4],[10,10,10,.2,.2,.2]]) {
  const matrix=pk.covariance3(inputs);assert.ok(matrix);
  const mv=pk.minimumVariance(matrix),rp=pk.riskParity(matrix);
  near(mv.reduce((a,b)=>a+b,0),1);near(rp.reduce((a,b)=>a+b,0),1);
  const variance=pk.portfolioVariance(mv,matrix);
  assert.ok(variance<=Math.min(...inputs.slice(0,3).map(v=>v*v))+1e-7);assertions++;
  const gradient=matrix.map(row=>pk.dot(row,mv));near(gradient[0],gradient[1]);near(gradient[1],gradient[2]);
  assert.ok(rp.every(w=>w>0));assertions++;
  const contributions=rp.map((w,i)=>w*pk.dot(matrix[i],rp));near(contributions[0],contributions[1]);near(contributions[1],contributions[2]);
}
near(calc('three-asset-return',[80,70,50,10,6,4]),calc('three-asset-return',[40,35,25,10,6,4]));
near(calc('three-correlation-determinant',[1,1,1]),0);
for(const [slug,args] of [
 ['three-asset-return',[0,0,0,10,6,4]],['three-asset-volatility',[40,35,25,20,15,10,.9,.9,-.9]],
 ['three-asset-minimum-variance-volatility',[20,15,10,1,1,1]],['three-asset-risk-parity-volatility',[20,15,10,.9,.9,-.9]],
 ['implied-two-asset-correlation',[50,20,10,100]],['target-return-risky-weight',[6,2,2]],
 ['target-return-leverage-with-funding',[2,10,4]],['invoice-discount-forgone-apr',[2,30,10]],
 ['equity-gordon-dividend-value',[3,4,4]],['equity-two-stage-dividend-value',[2,10,5,10,9]],
 ['equity-buyback-eps',[100000,50000,2000000,40]],['treasury-compensating-balance-cost',[8,100]],
 ['treasury-repo-collateral-call',[95000,100,98000]],['treasury-debt-maturity-share',[1100000,1000000]],
 ['treasury-facility-all-in-interest',[1000000,1100000,8,.5]],['treasury-forecast-error-percent',[12000,0]],
 ['terminal-gap-call',[100,100,20,1,5,2,90]],['terminal-gap-put',[100,100,20,1,5,2,110]],
 ['terminal-cash-range',[100,110,90,20,1,5,2]],['forward-start-call-value',[100,1,20,1,.5,5,2]],
])invalid(slug,args);
near(calc('inventory-eoq-cost-saving',[10000,50,2,Math.sqrt(500000)]),0);
near(calc('treasury-loan-sweep-balance',[10000,100000,20000]),0);
near(calc('equity-treasury-stock-dilution',[10000,50,40]),0);
near(calc('terminal-gap-call',[100,100,20,1,5,2,100]),calc('model-long-straddle-pv',[100,100,10,20,1,5,2])/2+(.5*(100*Math.exp(-.02)-100*Math.exp(-.05))),1e-7);
near(calc('terminal-power-payoff',[100,0,20,1,5,2]),Math.exp(-.05));
near(calc('terminal-power-payoff',[100,1,20,1,5,2]),100*Math.exp(-.02));
near(calc('terminal-put-profit-probability',[100,100,20,1,5,2,100]),0);
const forwardStart=calc('forward-start-call-value',[100,1,20,0,1,5,2])-calc('forward-start-put-value',[100,1,20,0,1,5,2]);
near(forwardStart,100*(Math.exp(-.02)-Math.exp(-.05)),1e-6);
near(calc('quanto-fixed-conversion-forward',[100,20,1,5,5,2,10,0,1.2]),120*Math.exp(-.02));
const quantoPositive=calc('quanto-fixed-conversion-call',[100,100,20,1,5,3,1,10,.5,1.2]);
const quantoNegative=calc('quanto-fixed-conversion-call',[100,100,20,1,5,3,1,10,-.5,1.2]);
assert.ok(quantoNegative>quantoPositive);assertions++;
const seventh=JSON.parse(await readFile(new URL('./batch-seven-fixtures.json',import.meta.url),'utf8'));
assert.deepEqual(new Set(Object.keys(seventh)),new Set(tools.slice(750,850).map(t=>t.slug)));
for(const tool of tools.slice(750,850)) near(tool.calculate(tool.fields.map(f=>f.initial)),seventh[tool.slug],tool.slug.startsWith('severity-lognormal')?2e-6:1e-7);
invalid('severity-uniform-layer',[2000,1000,1000,1000]);
invalid('regression-sse',[1,2,3,4,5,6,1,1,1,1,1,1]);
invalid('lease-remaining-liability',[1600,6,60,61]);
invalid('execution-two-level-buy-cost',[201,100,100,101,100]);
near(calc('lease-arrears-liability',[1000,0,60]),60000);
for(const side of [-1,1]) near(calc('execution-effective-spread',[101,100,100.5,side]),calc('execution-realized-spread',[101,100,100.5,side])+calc('execution-price-impact',[101,100,100.5,side]));
const eighth=JSON.parse(await readFile(new URL('./batch-eight-fixtures.json',import.meta.url),'utf8'));
assert.deepEqual(new Set(Object.keys(eighth)),new Set(tools.slice(850).map(t=>t.slug)));
for(const tool of tools.slice(850)) {
  try {near(tool.calculate(tool.fields.map(f=>f.initial)),eighth[tool.slug]);}
  catch(error){throw new Error('Eighth batch: '+tool.slug,{cause:error});}
  for(const f of tool.fields) near((f.initial-f.min)/f.step,Math.round((f.initial-f.min)/f.step),1e-8);
}
for(const [kind,args,mean] of [['binomial',[20,10],2],['poisson',[3],3],['geometric',[40],1.5],['negative-binomial',[3,40],4.5],['hypergeometric',[50,10,10],2]]) {
 for(const k of [0,1,3,10,30]) {
  near(calc(`count-${kind}-excess`,[...args,k])+calc(`count-${kind}-capped`,[...args,k]),mean);
  const cdf=calc(`count-${kind}-cumulative`,[...args,k]);assert.ok(cdf>=0&&cdf<=100+1e-10);assertions++;
  if(k>0)near(cdf-calc(`count-${kind}-cumulative`,[...args,k-1]),calc(`count-${kind}-exact`,[...args,k]));
 }
 const q=calc(`count-${kind}-quantile`,[...args,95]);assert.ok(calc(`count-${kind}-cumulative`,[...args,q])>=95-1e-10);assertions++;
 if(q>0){assert.ok(calc(`count-${kind}-cumulative`,[...args,q-1])<95);assertions++;}
}
near(calc('count-binomial-exact',[20,0,0]),100);
near(calc('count-binomial-exact',[20,100,20]),100);
near(calc('count-poisson-capped',[0,3]),0);
for(const kind of ['equal-principal','level-payment','escalating-coupon','indexed-principal']) {
 const grown=['escalating-coupon','indexed-principal'].includes(kind),base=[1000,6,5,2,...(grown?[2]:[])];
 const price=calc(`schedule-${kind}-price`,[...base,5]);
 near(calc(`schedule-${kind}-yield`,[...base,price]),5);
 const h=.001,up=calc(`schedule-${kind}-price`,[...base,5+h]),down=calc(`schedule-${kind}-price`,[...base,5-h]);
 near(calc(`schedule-${kind}-modified`,[...base,5]),-(up-down)/(2*h/100)/price,1e-6);
 near(calc(`schedule-${kind}-convexity`,[...base,5]),(up+down-2*price)/(h/100)**2/price,2e-5);
 near(calc(`schedule-${kind}-reinvestment`,[...base,0]),calc(`schedule-${kind}-cash`,base));
 near(calc(`schedule-${kind}-price`,[1000,0,5,2,...(grown?[0]:[]),0]),1000);
}
for(const v of [[60,50,12,5,10,4],[0,100,-10,12,5,-4],[100,0,5,4,-5,6],[40,40,3,7,3,7]]) {
 const [p,b,r,s,u,w]=v;near(calc('attribution-brinson-active',v),p/100*r+(1-p/100)*s-b/100*u-(1-b/100)*w);
 near(calc('attribution-brinson-active',v),calc('attribution-brinson-allocation',v)+calc('attribution-brinson-selection',v)+calc('attribution-brinson-interaction',v));
}
near(calc('insurance-chain-ladder-unpaid',[600000,1.5,400000]),calc('insurance-case-outstanding',[600000,400000])+calc('insurance-reported-ibnr',[600000,1.5]));
for(const loss of [0,100000,200000,500000,1000000]) near(calc('insurance-excess-layer-recovery',[loss,100000,250000])+calc('insurance-excess-retained-loss',[loss,100000,250000]),loss);
near(calc('insurance-bf-unreported',[1000000,65,1]),0);
near(calc('budget-learning-time',[100,16,100]),1600);
near(calc('budget-learning-incremental',[100,8,16,100]),800);
near(calc('budget-material-price',[1000,5,5]),0);
for(const [slug,args] of [
 ['count-hypergeometric-exact',[10,11,5,3]],['count-binomial-exact',[2.5,50,1]],['count-poisson-conditional',[0,0]],
 ['count-geometric-quantile',[40,100]],['schedule-level-payment-yield',[1000,6,5,2,1e9]],
 ['schedule-equal-principal-price',[1000,6,2.5,2,5]],['attribution-rebalance-fresh-cash',[100000,20000,100]],
 ['attribution-modified-dietz',[0,100,0,50]],['insurance-sliding-commission',[25,.5,60,70,35,15]],
 ['insurance-case-outstanding',[100,200]],['insurance-reserve-duration',[0,0,0,5]],
 ['budget-scrap-yield',[9500,100]],['budget-learning-incremental',[100,16,8,80]],['budget-high-low-variable-cost',[150000,110000,6000,6000]],
])invalid(slug,args);
console.log(`PASS: ${tools.length} unique tools, ${groups.length} groups, all default examples, ${assertions} numerical/domain checks.`);
