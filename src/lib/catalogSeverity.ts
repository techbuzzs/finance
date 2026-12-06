import type {Field,Tool} from './catalog';
import {severity} from './severityModels';
const f=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const families:{kind:string;name:string;fields:Field[];assumption:string}[]=[
 {kind:'exponential',name:'Exponential',fields:[f('Mean loss',1000,.01,1e7)],assumption:'Constant-hazard severity with supplied mean.'},
 {kind:'uniform',name:'Uniform',fields:[f('Minimum loss',0,0,1e7),f('Maximum loss',2000,.01,1e7)],assumption:'Uniform severity on ordered nonnegative bounds.'},
 {kind:'pareto',name:'Pareto I',fields:[f('Minimum loss',500,.01,1e7),f('Tail shape',3,1.01,20)],assumption:'Pareto Type I; shape above one ensures a finite mean.'},
 {kind:'lomax',name:'Lomax',fields:[f('Scale loss',1000,.01,1e7),f('Tail shape',3,1.01,20)],assumption:'Pareto Type II on nonnegative losses; finite-mean shape above one.'},
 {kind:'lognormal',name:'Lognormal severity',fields:[f('Median loss',1000,.01,1e7),f('Log standard deviation',.5,.01,2)],assumption:'Log loss is normal; median is a currency amount and log deviation is dimensionless.'},
];
const metrics=[
 ['quantile','loss quantile','Q(p) = inverse loss CDF'],
 ['exceedance','threshold exceedance probability','Probability = P(loss > threshold)'],
 ['stop-loss','expected deductible excess','Expected excess = E[max(loss − deductible, 0)]'],
 ['limited-mean','limited expected loss','Limited mean = E[min(loss, limit)]'],
 ['tail-mean','tail conditional mean','Tail mean = E[loss | loss > Q(p)]'],
 ['layer','expected insured layer payout','Layer = E[(loss−attachment)+] − E[(loss−attachment−width)+]'],
] as const;
export const severityTools:Tool[]=families.flatMap(family=>metrics.map(([metric,label,formula])=>{
 const probability=metric==='quantile'||metric==='tail-mean';
 const extra=probability?[f('Cumulative probability (%)',95,.01,99.99)]:[f(metric==='layer'?'Attachment':metric==='limited-mean'?'Policy limit':metric==='stop-loss'?'Deductible':'Threshold',1000,0,1e8)];
 if(metric==='layer')extra.push(f('Layer width',1000,.01,1e8));
 return {slug:`severity-${family.kind}-${metric}`,name:`${family.name} ${label}`,group:'Portfolio risk',description:family.assumption+' Single-loss model with supplied parameters; no fitting, event frequency, discounting or regulatory capital. Continuous distributions; tail means use a quantile threshold.',formula,fields:[...family.fields,...extra],unit:metric==='exceedance'?'%':'',calculate:v=>{
   const model=severity(family.kind,v.slice(0,family.fields.length));if(!model)return NaN;
   const x=v[family.fields.length];
   if(probability){if(x<=0||x>=100)return NaN;const q=model.quantile(x/100);return metric==='quantile'?q:q+model.excess(q)/(1-x/100);}
   if(x<0)return NaN;
   if(metric==='exceedance')return 100*model.survival(x);
   if(metric==='stop-loss')return model.excess(x);
   if(metric==='limited-mean')return Math.max(0,model.mean-model.excess(x));
   const width=v[family.fields.length+1];return width>0?Math.max(0,model.excess(x)-model.excess(x+width)):NaN;
 }};
}));
