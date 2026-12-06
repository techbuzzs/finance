import type { Field, Tool } from './catalog';
import { option } from './models';

type Leg = [number, 1 | -1, number]; // strike offset in spacings, call/put, signed quantity
type Strategy = [string, string, Leg[]];
const strategies: Strategy[] = [
  ['bull-call-spread','Bull call spread',[[-1,1,1],[1,1,-1]]],
  ['bear-put-spread','Bear put spread',[[1,-1,1],[-1,-1,-1]]],
  ['long-straddle','Long straddle',[[0,1,1],[0,-1,1]]],
  ['long-strangle','Long strangle',[[-1,-1,1],[1,1,1]]],
  ['call-butterfly','Call butterfly',[[-1,1,1],[0,1,-2],[1,1,1]]],
  ['call-condor','Call condor',[[-2,1,1],[-1,1,-1],[1,1,-1],[2,1,1]]],
  ['short-iron-condor','Short iron condor',[[-2,-1,1],[-1,-1,-1],[1,1,-1],[2,1,1]]],
  ['call-ratio-spread','One-by-two call ratio spread',[[-1,1,1],[1,1,-2]]],
  ['put-ratio-spread','One-by-two put ratio spread',[[1,-1,1],[-1,-1,-2]]],
  ['collar-overlay','Collar option overlay',[[-1,-1,1],[1,1,-1]]],
];
const field=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const fields=[field('Spot',100,.01,1e6),field('Central strike',100,.01,1e6),field('Strike spacing',10,.01,1e5),field('Volatility (%)',20,.01,300),field('Years',1,.01,50),field('Continuous rate (%)',5,-50,100),field('Dividend yield (%)',2,-50,100)];
export const strategyModels: Tool[] = strategies.flatMap(([slug,name,legs]) => (['pv','delta','gamma'] as const).map(metric=>({
  slug:`model-${slug}-${metric}`,
  name:`${name} ${metric==='pv'?'model value':metric}`,
  group:'Exotic & structured options', fields,
  description:`European BSM ${metric==='pv'?'signed option value (positive is premium payable)':metric==='delta'?'spot delta':'spot gamma'} per share. Common expiry and volatility, continuous dividends, no fees or early exercise. All leg strikes must be positive.${slug==='collar-overlay'?' Excludes the stock holding.':''}${slug.includes('ratio')?' Ratio spreads can have unbounded terminal losses.':''}`,
  formula:`Sum of signed leg ${metric}. Legs: ${legs.map(([offset,side,qty])=>`${qty>0?'+':''}${qty} ${side===1?'call':'put'} at K${offset>=0?'+':''}${offset}w`).join('; ')}`,
  unit:metric==='delta'?'delta':metric==='gamma'?'gamma':'',
  calculate:([s,k,w,v,t,r,q]:number[])=>{
    if(legs.some(([offset])=>k+offset*w<=0)) return NaN;
    return legs.reduce((sum,[offset,side,qty])=>sum+qty*option(s,k+offset*w,v/100,t,r/100,q/100,side)[metric],0);
  },
})));
