import type {Field,Tool} from './catalog';
import {bondSchedule,schedulePrice} from './scheduledBonds';
const f=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const common=[f('Original face',1000,.01,1e8),f('Annual coupon rate (%)',6,0,100),f('Whole years',5,1,30,1),f('Payments per year',2,1,12,1),f('Annual growth or index rate (%)',2,-20,20)];
const kinds=[['equal-principal','Equal-principal bond'],['level-payment','Level-payment debt'],['escalating-coupon','Escalating-coupon bond'],['indexed-principal','Indexed-principal bond']] as const;
const metrics=[['price','schedule price','PV = Σ cash flow/(1+y/m)^(m t)'],['macaulay','cash-flow Macaulay duration','Duration = Σ t PV(cash flow)/price'],['modified','cash-flow modified duration','Modified duration = Macaulay/(1+y/m)'],['convexity','cash-flow convexity','Convexity = Σ t(t+1/m)PV(cash flow)/[price(1+y/m)²]'],['dv01','schedule signed DV01','DV01 = PV(y+0.01 percentage point)−PV(y)'],['wal','weighted principal life','WAL = Σ t principal / Σ principal'],['interest','total scheduled interest','Interest = Σ scheduled coupon'],['cash','total scheduled cash','Cash = Σ principal + Σ interest'],['yield','schedule nominal yield','Solve PV(yield)=supplied price'],['reinvestment','terminal cash with reinvestment','Terminal value = Σ cash flow × (1+reinvestment/m)^(m(T−t))']] as const;
export const scheduledBondTools:Tool[]=kinds.flatMap(([kind,name])=>metrics.map(([metric,label,formula])=>{
 const usesGrowth=kind==='escalating-coupon'||kind==='indexed-principal';
 const fields=[...common.slice(0,4),...(usesGrowth?[common[4]]:[])];
 if(['price','macaulay','modified','convexity','dv01'].includes(metric))fields.push(f('Nominal annual yield (%)',5,-50,100));
 if(metric==='yield')fields.push(f('Observed full price',1020,.01,1e9));
 if(metric==='reinvestment')fields.push(f('Nominal reinvestment rate (%)',4,-50,100));
 return {slug:`schedule-${kind}-${metric}`,name:`${name} ${label}`,group:'Fixed income',fields,formula,unit:metric==='yield'?'%':['macaulay','modified','wal'].includes(metric)?'years':metric==='convexity'?'years²':'',description:'Deterministic coupon-date cash flows; no accrued interest, calendar adjustments, default or prepayment. Nominal rates compound at the supplied payment frequency. '+(kind==='escalating-coupon'?'Coupons grow fractionally each payment from the first coupon; principal stays fixed.':kind==='indexed-principal'?'Principal and coupons use a deterministic index without a deflation floor.':'Principal amortizes over all payments.')+' Yield solve is bounded to −50% through 100%.',calculate:v=>{
 const normalized=[...v.slice(0,4),usesGrowth?v[4]:0],flows=bondSchedule(kind,normalized);if(!flows)return NaN;
 const m=v[3],extra=v[usesGrowth?5:4];
 const cash=flows.reduce((s,c)=>s+c.interest+c.principal,0),interest=flows.reduce((s,c)=>s+c.interest,0);
 if(metric==='cash')return cash;if(metric==='interest')return interest;
 if(metric==='wal')return flows.reduce((s,c)=>s+c.time*c.principal,0)/flows.reduce((s,c)=>s+c.principal,0);
 if(metric==='reinvestment')return flows.reduce((s,c)=>s+(c.principal+c.interest)*(1+extra/100/m)**(m*(v[2]-c.time)),0);
 if(metric==='yield'){let lo=-50,hi=100;if(extra<schedulePrice(flows,hi,m)||extra>schedulePrice(flows,lo,m))return NaN;for(let i=0;i<100;i++){const mid=(lo+hi)/2;if(schedulePrice(flows,mid,m)>extra)lo=mid;else hi=mid;}return (lo+hi)/2;}
 const pv=schedulePrice(flows,extra,m);if(metric==='price')return pv;
 if(metric==='dv01')return schedulePrice(flows,extra+.01,m)-pv;
 const weighted=flows.reduce((s,c)=>s+c.time*(c.interest+c.principal)*(1+extra/100/m)**(-c.time*m),0)/pv;
 if(metric==='macaulay')return weighted;if(metric==='modified')return weighted/(1+extra/100/m);
 return flows.reduce((s,c)=>s+c.time*(c.time+1/m)*(c.interest+c.principal)*(1+extra/100/m)**(-c.time*m),0)/pv/(1+extra/100/m)**2;
 }};
}));
