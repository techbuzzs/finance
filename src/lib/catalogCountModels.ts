import type {Field,Tool} from './catalog';
import {countProbabilities} from './countModels';
const f=(name:string,initial:number,min:number,max:number,step=1):Field=>({name,initial,min,max,step});
const families=[
 {kind:'binomial',name:'Binomial event count',fields:[f('Independent trials',20,1,100),f('Event probability (%)',10,0,100,.01)],note:'Independent identical Bernoulli trials.'},
 {kind:'poisson',name:'Poisson event count',fields:[f('Expected count',3,0,100,.01)],note:'Constant independent event intensity over one supplied horizon.'},
 {kind:'geometric',name:'Geometric failure count',fields:[f('Success probability (%)',40,10,100,.01)],note:'Number of failures before the first success, starting at zero.'},
 {kind:'negative-binomial',name:'Negative-binomial failure count',fields:[f('Required successes',3,1,20),f('Success probability (%)',40,10,100,.01)],note:'Failures before the supplied integer number of successes.'},
 {kind:'hypergeometric',name:'Hypergeometric event count',fields:[f('Population size',50,1,200),f('Population event members',10,0,200),f('Draws without replacement',10,0,200)],note:'Uniform sampling without replacement; event members and draws cannot exceed population.'},
];
const metrics=[['exact','exact-count probability','P(N=k)'],['cumulative','cumulative count probability','P(N≤k)'],['quantile','count quantile','Smallest k with P(N≤k)≥p'],['excess','expected excess count','E[max(N−k,0)]'],['capped','expected capped count','E[min(N,k)]'],['conditional','conditional tail count','E[N | N>k]']] as const;
export const countTools:Tool[]=families.flatMap(family=>metrics.map(([metric,label,formula])=>({slug:`count-${family.kind}-${metric}`,name:`${family.name} ${label}`,group:'Portfolio risk',formula,description:family.note+' Supplied distribution parameters, not a fitted default forecast. Infinite-support families sum through count 2,000 and reject inadequate mass; zero-probability conditional tails are undefined.',fields:[...family.fields,metric==='quantile'?f('Cumulative probability (%)',95,.01,99.99,.01):f('Count threshold',3,0,2000)],unit:metric==='exact'||metric==='cumulative'?'%':'events',calculate:v=>{
 const ps=countProbabilities(family.kind,v),k=v[family.fields.length];if(!ps)return NaN;
 if(metric==='quantile'){if(k<=0||k>=100)return NaN;let sum=0;for(let i=0;i<ps.length;i++){sum+=ps[i];if(sum>=k/100-1e-14)return i;}return NaN;}
 if(!Number.isInteger(k)||k<0)return NaN;
 if(metric==='exact')return 100*(ps[k]||0);
 if(metric==='cumulative')return 100*ps.slice(0,k+1).reduce((s,p)=>s+p,0);
 if(metric==='excess')return ps.reduce((s,p,i)=>s+p*Math.max(i-k,0),0);
 if(metric==='capped')return ps.reduce((s,p,i)=>s+p*Math.min(i,k),0);
 const tail=ps.slice(k+1).reduce((s,p)=>s+p,0);return tail>1e-14?ps.reduce((s,p,i)=>s+(i>k?i*p:0),0)/tail:NaN;
}})));
