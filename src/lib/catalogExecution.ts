import type {Field,Tool} from './catalog';
const f=(name:string,initial:number,min=0,max=1e9,step=.01):Field=>({name,initial,min,max,step});
const p=(name:string,initial:number)=>f(name,initial,.01);
type Row=[string,string,string,Field[],Tool['calculate'],string?];
const fills=[p('Fill 1 price',100),f('Fill 1 quantity',100),p('Fill 2 price',101),f('Fill 2 quantity',200),p('Fill 3 price',99),f('Fill 3 quantity',100)];
const order=[f('Intended quantity',500),f('Executed quantity',400),p('Arrival price',100),p('Average fill price',101),p('Final mark price',102),f('Fees',20)];
const spread=[p('Fill price',100.1),p('Arrival midpoint',100),p('Later midpoint',100.05),f('Side (+1 buy, -1 sell)',1,-1,1,2)];
const rows:Row[]=[
 ['three-fill-vwap','Three-fill execution VWAP','VWAP = Σ(fill price × quantity)/Σquantity',fills,([a,x,b,y,c,z])=>x+y+z>0?(a*x+b*y+c*z)/(x+y+z):NaN],
 ['buy-implementation-shortfall','Buy-order implementation shortfall','Cost = filled × (fill−arrival)+unfilled × (final−arrival)+fees',order,([q,x,a,p,m,f])=>x<=q?x*(p-a)+(q-x)*(m-a)+f:NaN],
 ['sell-implementation-shortfall','Sell-order implementation shortfall','Cost = filled × (arrival−fill)+unfilled × (arrival−final)+fees',order,([q,x,a,p,m,f])=>x<=q?x*(a-p)+(q-x)*(a-m)+f:NaN],
 ['buy-opportunity-cost','Unfilled buy-order opportunity cost','Cost = (intended−filled) × (final−arrival)',order.slice(0,3).concat(order[4]),([q,x,a,m])=>x<=q?(q-x)*(m-a):NaN],
 ['fill-rate','Order fill rate','Fill rate = executed/intended',[p('Intended quantity',500),f('Executed quantity',400)],([q,x])=>x<=q?100*x/q:NaN,'%'],
 ['participation','Execution volume participation','Participation = executed/market volume in matching interval',[f('Executed quantity',400),p('Market volume',10000)],([q,v])=>q<=v?100*q/v:NaN,'%'],
 ['effective-spread','Signed effective spread','Basis points = 2 × side × (fill−arrival midpoint)/arrival midpoint × 10000',spread,([p,m,,s])=>Math.abs(s)===1?2*s*(p-m)/m*10000:NaN,'bps'],
 ['realized-spread','Signed realized spread','Basis points = 2 × side × (fill−later midpoint)/arrival midpoint × 10000',spread,([p,m,l,s])=>Math.abs(s)===1?2*s*(p-l)/m*10000:NaN,'bps'],
 ['price-impact','Signed midpoint price impact','Basis points = 2 × side × (later−arrival midpoint)/arrival midpoint × 10000',spread,([,m,l,s])=>Math.abs(s)===1?2*s*(l-m)/m*10000:NaN,'bps'],
 ['two-level-buy-cost','Two-level ask-book purchase cost','Cost = min(order,level1 size) × ask1 + remainder × ask2',[f('Order quantity',150),p('First ask',100),f('First ask size',100),p('Second ask',101),f('Second ask size',100)],([q,a,x,b,y])=>b>=a&&q<=x+y?Math.min(q,x)*a+Math.max(q-x,0)*b:NaN],
 ['budget-units','Whole units affordable including per-unit fee','Units = floor((cash−fixed fee)/(price+per-unit fee))',[f('Cash budget',10000),p('Unit price',99),f('Per-unit fee',.1),f('Fixed fee',5)],([c,p,u,f])=>c>=f?Math.floor((c-f)/(p+u)):0,'units'],
 ['venue-cost-saving','Buy venue routing cost difference','Cost A−cost B = quantity × [(priceA+feeA)−(priceB+feeB)]',[f('Quantity',1000),p('Venue A ask',100),f('A per-unit fee',.02,-100,100),p('Venue B ask',100.01),f('B per-unit fee',0,-100,100)],([q,a,f,b,g])=>q*(a+f-b-g)],
 ['minimum-commission','Per-unit commission with minimum','Commission = max(minimum,quantity × rate)',[f('Quantity',100),f('Commission per unit',.01),f('Minimum commission',2)],([q,r,m])=>Math.max(m,q*r)],
 ['capped-commission','Percentage commission with cap','Commission = min(cap,notional × rate/100)',[f('Executed notional',100000),f('Commission rate (%)',.1,0,100),f('Commission cap',50)],([v,r,c])=>Math.min(c,v*r/100)],
 ['tiered-commission','Marginal two-tier commission','Charge = min(quantity,breakpoint) × first rate + excess × second rate',[f('Quantity',1500),f('Tier breakpoint',1000),f('First per-unit rate',.01),f('Second per-unit rate',.005,0,100,.001)],([q,b,r,s])=>Math.min(q,b)*r+Math.max(q-b,0)*s],
 ['maker-taker-charge','Mixed maker/taker execution fees','Charge = maker quantity × signed maker fee + taker quantity × taker fee',[f('Maker quantity',600),f('Maker per-unit fee',-.002,-100,100,.001),f('Taker quantity',400),f('Taker per-unit fee',.003,0,100,.001)],([m,r,t,s])=>m*r+t*s],
 ['fill-dispersion','Quantity-weighted execution price deviation','Deviation = sqrt(Σ quantity × (price−VWAP)²/total quantity)',fills,([a,x,b,y,c,z])=>{const n=x+y+z;if(!n)return NaN;const m=(a*x+b*y+c*z)/n;return Math.sqrt((x*(a-m)**2+y*(b-m)**2+z*(c-m)**2)/n);}],
 ['round-trip-net','Executed round-trip net trading P&L','P&L = quantity × (sell−buy)−entry fees−exit fees',[f('Quantity',100),p('Buy fill price',100),p('Sell fill price',102),f('Entry fees',5),f('Exit fees',5)],([q,b,s,e,x])=>q*(s-b)-e-x],
 ['clearing-charge','Trade clearing and ticket charge','Charge = tickets × ticket fee + notional × clearing basis points/10000',[f('Ticket count',10,0,1e6,1),f('Fee per ticket',.5),f('Executed notional',100000),f('Clearing rate (bps)',.2,0,100,.001)],([n,f,v,b])=>n*f+v*b/10000],
 ['spread-capture','Matched passive round-trip spread capture','Gross capture = matched quantity × (passive sell−passive buy)',[f('Matched quantity',1000),p('Passive buy price',99.9),p('Passive sell price',100.1)],([q,b,s])=>q*(s-b)],
];
export const executionTools:Tool[]=rows.map(([slug,name,formula,fields,calculate,unit=''])=>({slug:'execution-'+slug,name,formula,fields,calculate,unit,group:'Fee, tax & margin scenarios',description:'Supplied execution records and hypothetical fee schedules; no market feed, routing recommendation or broker lookup. Shortfall is positive for a cost and negative for a saving. Signed spread uses +1 for buyer-initiated and −1 for seller-initiated trades, and a supplied later midpoint. No market-impact forecast or taxes are inferred.'}));
