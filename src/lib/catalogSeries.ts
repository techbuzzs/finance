import type {Field,Tool} from './catalog';
import {solveMonotone} from './financeKernels';
import {sum,mean,variance,covariance,correlation,compound,quantile,drawdowns,streak,npv,payback} from './seriesKernels';
const field=(name:string,initial:number,min=-100,max=1000,step=.001):Field=>({name,initial,min,max,step});
const observations=[5,-2,3,-4,1,2];
const returns=observations.map((v,i)=>field(`Month ${i+1} return (%)`,v));
const prefix='Six sequential monthly simple returns, oldest first. Small-sample illustration, not a robust risk estimate. ';
type Metric=[string,string,string,string,(v:number[])=>number,string?];
const retMetrics:Metric[]=[
  ['mean','Arithmetic mean return','Equal-weight arithmetic monthly average.','Mean = sum(r)/6',mean,'%'],
  ['median','Median return','Linear interpolation between the central two sorted observations.','Median = (sorted r3 + sorted r4)/2',x=>quantile(x,.5),'%'],
  ['sample-volatility','Sample return volatility','Sample standard deviation with five degrees of freedom.','SD = sqrt(sum((r−mean)²)/5)',x=>Math.sqrt(variance(x)),'%'],
  ['sample-variance','Sample return variance','Variance measured in squared percentage points, not decimal-return variance.','Variance = sum((r−mean)²)/5',x=>variance(x),'percentage points²'],
  ['annualized-volatility','Annualized sample volatility','Monthly sample deviation times square root of twelve; assumes independent stationary returns.','Annual SD = monthly SD × sqrt(12)',x=>Math.sqrt(12*variance(x)),'%'],
  ['geometric-mean','Geometric monthly return','Constant monthly return reproducing the six-month compound wealth.','Geometric = product(1+r)^(1/6)−1',x=>100*(compound(x)**(1/6)-1),'%'],
  ['total-return','Six-month total return','Compound holding-period return, without external cash flows.','Total = product(1+r)−1',x=>100*(compound(x)-1),'%'],
  ['annualized-return','Annualized compounded return','Annualize six months by squaring the ending wealth multiplier; not a forecast.','Annualized = product(1+r)^2−1',x=>100*(compound(x)**2-1),'%'],
  ['best-month','Best monthly return','Largest simple monthly return in the sample.','Best = max(r)',x=>Math.max(...x),'%'],
  ['worst-month','Worst monthly return','Smallest simple monthly return in the sample.','Worst = min(r)',x=>Math.min(...x),'%'],
  ['range','Monthly return range','Distance between best and worst monthly return.','Range = max(r)−min(r)',x=>Math.max(...x)-Math.min(...x),'percentage points'],
  ['mean-absolute-deviation','Mean absolute return deviation','Average absolute distance from the arithmetic mean.','MAD = mean(|r−mean(r)|)',x=>mean(x.map(v=>Math.abs(v-mean(x)))),'percentage points'],
  ['root-mean-square','Return root mean square','Root mean square about zero, without mean subtraction.','RMS = sqrt(mean(r²))',x=>Math.sqrt(mean(x.map(v=>v*v))),'%'],
  ['moment-skewness','Return moment skewness','Population central-moment skewness without finite-sample bias correction. Constant samples are undefined.','Skew = m3/m2^(3/2)',x=>{const m=mean(x),v=variance(x,false);return v>0?mean(x.map(r=>(r-m)**3))/v**1.5:NaN;}],
  ['excess-kurtosis','Return excess kurtosis','Population central-moment excess kurtosis; subtracts three, without finite-sample bias correction.','Excess kurtosis = m4/m2²−3',x=>{const m=mean(x),v=variance(x,false);return v>0?mean(x.map(r=>(r-m)**4))/(v*v)-3:NaN;}],
  ['downside-deviation','Zero-target downside deviation','Root mean squared shortfall below zero using all six observations in the denominator.','Downside = sqrt(mean(min(r,0)²))',x=>Math.sqrt(mean(x.map(v=>Math.min(v,0)**2))),'%'],
  ['upside-deviation','Zero-target upside deviation','Root mean squared positive return using all six observations.','Upside = sqrt(mean(max(r,0)²))',x=>Math.sqrt(mean(x.map(v=>Math.max(v,0)**2))),'%'],
  ['positive-month-rate','Positive month frequency','Strictly positive monthly returns divided by six; zero is not a positive month.','Hit rate = count(r>0)/6',x=>100*x.filter(v=>v>0).length/x.length,'%'],
  ['average-positive-month','Average positive monthly return','Mean conditional on strictly positive returns; undefined if none are positive.','Average gain = mean(r where r>0)',x=>mean(x.filter(v=>v>0)),'%'],
  ['average-negative-month','Average negative monthly return','Signed mean of strictly negative returns; undefined without negative observations.','Average loss = mean(r where r<0)',x=>mean(x.filter(v=>v<0)),'%'],
  ['conditional-gain-loss-ratio','Conditional gain-loss ratio','Average positive return divided by absolute average negative return; both subsets required.','Ratio = mean(gains)/abs(mean(losses))',x=>mean(x.filter(v=>v>0))/Math.abs(mean(x.filter(v=>v<0)))],
  ['return-gain-loss-sum-ratio','Sum-of-returns gain-loss ratio','Sum of positive returns over absolute sum of negative returns; return-based, not currency P&L.','Ratio = sum(gains)/abs(sum(losses))',x=>{const loss=-sum(x.filter(v=>v<0));return loss>0?sum(x.filter(v=>v>0))/loss:NaN;}],
  ['historical-var-80','Six-observation historical VaR 80%','Loss-positive 80% VaR using the linearly interpolated 20th return percentile; a gain can produce negative VaR.','VaR = −quantile(return,0.20)',x=>-quantile(x,.2),'%'],
  ['historical-tail-mean-80','Six-observation tail mean 80%','Negative average of observations at or below the 20th percentile. Discrete empirical tail mean includes ties.','Tail loss = −mean(r ≤ quantile(r,0.20))',x=>-mean(x.filter(v=>v<=quantile(x,.2))),'%'],
  ['maximum-drawdown','Six-month maximum drawdown','Peak-to-trough compounded wealth decline, including initial wealth as a possible peak.','MDD = max(1−wealth/running peak)',x=>Math.max(...drawdowns(x)),'%'],
  ['ulcer-index','Six-month ulcer index','Root mean squared percentage drawdown at six month ends, including initial wealth in running peaks.','Ulcer = sqrt(mean(drawdown²))',x=>Math.sqrt(mean(drawdowns(x).map(v=>v*v))),'%'],
  ['calmar-ratio','Six-month sample Calmar ratio','Annualized compounded return divided by observed maximum drawdown; undefined if no drawdown.','Calmar = annualized return / max drawdown',x=>{const d=Math.max(...drawdowns(x));return d>0?100*(compound(x)**2-1)/d:NaN;}],
  ['longest-winning-streak','Longest positive-month streak','Consecutive strictly positive returns; zero interrupts a streak.','Longest consecutive count(r>0)',x=>streak(x,true),'months'],
  ['longest-losing-streak','Longest negative-month streak','Consecutive strictly negative returns; zero interrupts a streak.','Longest consecutive count(r<0)',x=>streak(x,false),'months'],
  ['lag-one-correlation','Lag-one return correlation','Pearson correlation between months 1–5 and months 2–6; undefined for constant lagged vectors.','Corr(r1…r5, r2…r6)',x=>correlation(x.slice(0,-1),x.slice(1))],
];
const pairFields=[...returns.map(f=>({...f,name:'Portfolio '+f.name})),...[3,-1,2,-2,1,1].map((v,i)=>field(`Benchmark Month ${i+1} return (%)`,v))];
const pairMetrics:Metric[]=[
  ['beta','Sample benchmark beta','OLS slope with an intercept, using six matched months.','Beta = sample covariance(P,B)/sample variance(B)',v=>{const a=v.slice(0,6),b=v.slice(6),s=variance(b);return s>0?covariance(a,b)/s:NaN;}],
  ['alpha','Sample monthly regression alpha','OLS intercept; raw returns, not excess returns over a risk-free rate.','Alpha = mean(P)−beta × mean(B)',v=>{const a=v.slice(0,6),b=v.slice(6),s=variance(b);return s>0?mean(a)-covariance(a,b)/s*mean(b):NaN;},'%'],
  ['correlation','Matched-return correlation','Pearson correlation of portfolio and benchmark returns.','Correlation = covariance/(SDp × SDb)',v=>correlation(v.slice(0,6),v.slice(6))],
  ['r-squared','Benchmark regression R-squared','Squared Pearson correlation for a simple regression with intercept; constant vectors are undefined.','R² = correlation²',v=>100*correlation(v.slice(0,6),v.slice(6))**2,'%'],
  ['covariance','Matched-return sample covariance','Sample covariance in squared percentage points, with five degrees of freedom.','Covariance = sum((P−meanP)(B−meanB))/5',v=>covariance(v.slice(0,6),v.slice(6)),'percentage points²'],
  ['tracking-error','Observed monthly tracking error','Sample standard deviation of matched active monthly returns.','TE = sample SD(P−B)',v=>Math.sqrt(variance(v.slice(0,6).map((p,i)=>p-v[i+6]))),'%'],
  ['information-ratio','Observed monthly information ratio','Mean active monthly return divided by its sample deviation; not annualized.','IR = mean(P−B)/sample SD(P−B)',v=>{const a=v.slice(0,6).map((p,i)=>p-v[i+6]),s=variance(a);return s>0?mean(a)/Math.sqrt(s):NaN;}],
  ['upside-capture','Arithmetic upside capture','Mean portfolio return in positive benchmark months divided by corresponding mean benchmark return.','Capture = mean(P | B>0)/mean(B | B>0)',v=>{const ids=v.slice(6).flatMap((b,i)=>b>0?[i]:[]);return ids.length?100*mean(ids.map(i=>v[i]))/mean(ids.map(i=>v[i+6])):NaN;},'%'],
  ['downside-capture','Arithmetic downside capture','Mean portfolio return in negative benchmark months relative to mean benchmark decline.','Capture = mean(P | B<0)/mean(B | B<0)',v=>{const ids=v.slice(6).flatMap((b,i)=>b<0?[i]:[]);return ids.length?100*mean(ids.map(i=>v[i]))/mean(ids.map(i=>v[i+6])):NaN;},'%'],
  ['relative-wealth-return','Benchmark-relative compounded return','Ratio of ending wealth multipliers minus one; undefined if benchmark wealth is zero.','Relative return = product(1+P)/product(1+B)−1',v=>{const b=compound(v.slice(6));return b>0?100*(compound(v.slice(0,6))/b-1):NaN;},'%'],
];
const flows=[-1000,250,250,250,250,250].map((v,i)=>field(`Year ${i} cash flow`,v,-1e9,1e9,1));
const discount=field('Effective annual discount rate (%)',10,-90,100,.01);
const cashMetrics:Metric[]=[
  ['npv','Six-date cash-flow NPV','Year 0 occurs today; years 1–5 are end-year cash flows. Positive receipts and negative payments.','NPV = sum(CFt/(1+r)^t)',v=>npv(v.slice(1),v[0]/100)],
  ['irr','Conventional five-year project IRR','One negative initial cost followed by nonnegative receipts. Rejects nonconventional signs and roots outside −90% to 500%.','Find IRR with sum(CFt/(1+IRR)^t)=0',v=>{const c=v.slice(1);return c[0]<0&&c.slice(1).every(x=>x>=0)?100*solveMonotone(r=>npv(c,r),0,-.9,5):NaN;},'%'],
  ['mirr','Five-year cash-flow MIRR','Uses the supplied effective rate for both financing negative flows and reinvesting positive flows over five years.','MIRR = (FV positive / −PV negative)^(1/5)−1',v=>{const r=v[0]/100,c=v.slice(1),neg=sum(c.map((x,t)=>Math.min(x,0)/(1+r)**t)),pos=sum(c.map((x,t)=>Math.max(x,0)*(1+r)**(5-t)));return neg<0&&pos>0?100*((pos/-neg)**.2-1):NaN;},'%'],
  ['simple-payback','Five-year cash-flow payback','Negative initial cost and nonnegative later cash flows; fractional recovery assumes uniform within-year receipts. Undefined if unrecovered.','First cumulative recovery with fractional final year',v=>payback(v.slice(1)),'years'],
  ['discounted-payback','Five-year discounted cash-flow payback','Negative initial cost and nonnegative receipts, discounted at the supplied rate; default may require a low discount to recover.','First discounted cumulative recovery; interpolate recovery year',v=>payback(v.slice(1),v[0]/100),'years'],
  ['profitability-index','Five-year cash-flow profitability index','PV of nonnegative future receipts divided by initial outlay; negative initial cash required.','PI = PV future receipts / −CF0',v=>{const c=v.slice(1);return c[0]<0&&c.slice(1).every(x=>x>=0)?(npv(c,v[0]/100)-c[0])/-c[0]:NaN;}],
  ['receipt-duration','Cash receipt Macaulay duration','PV-weighted timing of nonnegative years 1–5 receipts, ignoring the initial investment.','Duration = sum(t × PV receipts)/sum(PV receipts)',v=>{const c=v.slice(2),r=v[0]/100,pv=c.map((x,i)=>x/(1+r)**(i+1));return c.every(x=>x>=0)&&sum(pv)>0?sum(pv.map((x,i)=>x*(i+1)))/sum(pv):NaN;},'years'],
  ['net-cash-profit','Five-year undiscounted cash profit','Sum of the initial investment and five annual receipts/payments; no discounting.','Net cash = sum(CF0…CF5)',v=>sum(v.slice(1))],
  ['receipt-modified-duration','Cash receipt modified duration','Rate sensitivity of nonnegative future receipts with annual compounding; initial cash excluded.','Modified duration = weighted receipt duration/(1+r)',v=>{const c=v.slice(2),r=v[0]/100,pv=c.map((x,i)=>x/(1+r)**(i+1));return c.every(x=>x>=0)&&sum(pv)>0?sum(pv.map((x,i)=>x*(i+1)))/sum(pv)/(1+r):NaN;},'years'],
  ['reinvested-receipt-value','Reinvested annual receipts at year five','Compound years 1–5 cash flows to year five at supplied rate; excludes the initial investment.','FV = sum(CFt(1+r)^(5−t)), t=1…5',v=>sum(v.slice(2).map((c,i)=>c*(1+v[0]/100)**(4-i)))],
];
export const seriesTools:Tool[]=[
  ...retMetrics.map(([slug,name,description,formula,calculate,unit=''])=>({slug:'series-'+slug,name,description:prefix+description,formula,calculate,unit,fields:returns,group:'Portfolio risk',pasteGroups:[{label:'Monthly returns',start:0,count:6}]})),
  ...pairMetrics.map(([slug,name,description,formula,calculate,unit=''])=>({slug:'paired-'+slug,name,description:'Six matched monthly simple returns per series, oldest first. '+description,formula,calculate,unit,fields:pairFields,group:'Portfolio risk',pasteGroups:[{label:'Portfolio returns',start:0,count:6},{label:'Benchmark returns',start:6,count:6}]})),
  ...cashMetrics.map(([slug,name,description,formula,calculate,unit=''])=>{
    const usesRate=!['irr','simple-payback','net-cash-profit'].includes(slug);
    return {slug:'cashflows-'+slug,name,description,formula,calculate:usesRate?calculate:(v:number[])=>calculate([0,...v]),unit,fields:usesRate?[{...discount,initial:slug==='discounted-payback'?5:10},...flows]:flows,group:'Corporate finance',pasteGroups:[{label:'Year 0 through year 5 cash flows',start:usesRate?1:0,count:6}]};
  }),
];
