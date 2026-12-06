import type {Field,Tool} from './catalog';
const f=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const beta=(name:string,initial:number)=>f(name+' (%)',initial,-20,20);
const tau=(name:string,initial:number)=>f(name,initial,.01,50);
const loading=(x:number)=>-Math.expm1(-x)/x;
type Shape={slug:string;name:string;fields:Field[];formula:string;zero:(t:number,p:number[])=>number;forward:(t:number,p:number[])=>number};
const shapes:Shape[]=[
  {slug:'linear-zero',name:'Linear zero curve',fields:[beta('Intercept',3),f('Slope (percentage points/year)',.2,-1,1)],formula:'z(t)=a+bt; f(t)=a+2bt',zero:(t,[a,b])=>a+b*t,forward:(t,[a,b])=>a+2*b*t},
  {slug:'quadratic-zero',name:'Quadratic zero curve',fields:[beta('Intercept',3),f('Slope (points/year)',.2,-1,1),f('Curvature (points/year²)',.01,-.02,.02,.001)],formula:'z(t)=a+bt+ct²; f(t)=a+2bt+3ct²',zero:(t,[a,b,c])=>a+b*t+c*t*t,forward:(t,[a,b,c])=>a+2*b*t+3*c*t*t},
  {slug:'exponential-zero',name:'Exponential zero curve',fields:[beta('Long-run rate',4),beta('Transient spread',-2),tau('Decay time years',2)],formula:'z(t)=a+b exp(−t/τ); f(t)=a+b exp(−t/τ)(1−t/τ)',zero:(t,[a,b,tau])=>a+b*Math.exp(-t/tau),forward:(t,[a,b,tau])=>a+b*Math.exp(-t/tau)*(1-t/tau)},
  {slug:'nelson-siegel',name:'Nelson–Siegel curve',fields:[beta('Level beta 0',4),beta('Slope beta 1',-2),beta('Curvature beta 2',1),tau('Decay time years',2)],formula:'z=β0+β1 L(t/τ)+β2[L(t/τ)−exp(−t/τ)]; L(x)=(1−exp(−x))/x',zero:(t,[a,b,c,tau])=>a+b*loading(t/tau)+c*(loading(t/tau)-Math.exp(-t/tau)),forward:(t,[a,b,c,tau])=>a+b*Math.exp(-t/tau)+c*t/tau*Math.exp(-t/tau)},
  {slug:'svensson',name:'Svensson curve',fields:[beta('Level beta 0',4),beta('Slope beta 1',-2),beta('First curvature beta 2',1),tau('First decay years',2),beta('Second curvature beta 3',.5),tau('Second decay years',5)],formula:'z=NS(t;β0,β1,β2,τ1)+β3[L(t/τ2)−exp(−t/τ2)]',zero:(t,[a,b,c,tau,d,u])=>a+b*loading(t/tau)+c*(loading(t/tau)-Math.exp(-t/tau))+d*(loading(t/u)-Math.exp(-t/u)),forward:(t,[a,b,c,tau,d,u])=>a+b*Math.exp(-t/tau)+c*t/tau*Math.exp(-t/tau)+d*t/u*Math.exp(-t/u)},
];
export const curveTools:Tool[]=shapes.flatMap(shape=>(['zero-rate','discount-factor','instantaneous-forward','annual-par-coupon'] as const).map(metric=>({
  slug:`curve-${shape.slug}-${metric}`,name:`${shape.name} ${metric.replaceAll('-',' ')}`,
  group:'Rates & credit derivatives',fields:[f(metric==='annual-par-coupon'?'Annual coupon periods':'Maturity years',5,metric==='annual-par-coupon'?1:.01,50,metric==='annual-par-coupon'?1:.01),...shape.fields],
  description:`Supplied ${shape.name.toLowerCase()} parameters; no quote calibration. Rates use continuous compounding. ${metric==='annual-par-coupon'?'Annual coupon-date settlement with redemption at par.':'Negative rates are supported.'} Shape constraints and economic plausibility are not enforced.`,
  formula:shape.formula+'; D(t)=exp(−t z(t)/100); par=(1−D(n))/Σ D(i)',unit:metric==='discount-factor'?'':'%',
  calculate:([t,...parameters])=>{
    if(metric==='zero-rate')return shape.zero(t,parameters);
    if(metric==='instantaneous-forward')return shape.forward(t,parameters);
    const discount=(u:number)=>Math.exp(-u*shape.zero(u,parameters)/100);
    if(metric==='discount-factor')return discount(t);
    if(!Number.isInteger(t))return NaN;
    let annuity=0;for(let i=1;i<=t;i++)annuity+=discount(i);
    return 100*(1-discount(t))/annuity;
  },
})));
