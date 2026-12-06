import type {Field,Tool} from './catalog';
import {regression} from './regressionDiagnostics';
const f=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const sample=[...[2,-1,4,1,-3,5].map((v,i)=>f(`Response ${i+1}`,v,-1000,1000)),...[1,-1,2,0,-2,3].map((v,i)=>f(`Predictor ${i+1}`,v,-1000,1000))];
const prediction=f('New predictor value',1.5,-1000,1000),critical=f('Supplied t critical value',2.776,.001,20,.001),index=f('Observation number',3,1,6,1);
type Fit=NonNullable<ReturnType<typeof regression>>;
type Row=[string,string,string,(r:Fit,v:number[])=>number,Field[]?,string?];
const rows:Row[]=[
 ['sse','Residual sum of squares','SSE = Σ residual²',r=>r.sse],
 ['residual-deviation','Regression residual standard deviation','s = sqrt(SSE / 4)',r=>Math.sqrt(r.mse)],
 ['slope-standard-error','Slope standard error','SE(beta) = s / sqrt(Sxx)',r=>Math.sqrt(r.mse/r.xx)],
 ['intercept-standard-error','Intercept standard error','SE(alpha) = s sqrt(1/6 + mean(x)²/Sxx)',r=>Math.sqrt(r.mse*r.leverage(0))],
 ['slope-t','Zero-slope t statistic','t = beta / SE(beta)',r=>r.mse>1e-20?r.beta/Math.sqrt(r.mse/r.xx):NaN],
 ['intercept-t','Zero-intercept t statistic','t = alpha / SE(alpha)',r=>r.mse>1e-20?r.alpha/Math.sqrt(r.mse*r.leverage(0)):NaN],
 ['adjusted-r-squared','Adjusted regression R-squared','Adjusted R² = 1 − (SSE/4)/(SST/5)',r=>r.yy>0?100*(1-r.mse/(r.yy/5)):NaN,[],'%'],
 ['f-statistic','Single-predictor regression F statistic','F = beta² Sxx / MSE',r=>r.mse>1e-20?r.beta*r.beta*r.xx/r.mse:NaN],
 ['predicted-response','Fitted response at new predictor','Prediction = alpha + beta x0',(r,v)=>r.alpha+r.beta*v[12],[prediction]],
 ['mean-response-error','Mean response standard error','SE(mean) = s sqrt(1/6+(x0−mean(x))²/Sxx)',(r,v)=>Math.sqrt(r.mse*r.leverage(v[12])),[prediction]],
 ['prediction-error','Individual prediction standard error','SE(prediction) = s sqrt(1+1/6+(x0−mean(x))²/Sxx)',(r,v)=>Math.sqrt(r.mse*(1+r.leverage(v[12]))),[prediction]],
 ['observation-leverage','Regression observation leverage','h = 1/6 + (xi−mean(x))²/Sxx',(r,v)=>Number.isInteger(v[12])&&v[12]>=1&&v[12]<=6?r.leverage(r.x[v[12]-1]):NaN,[index]],
 ['cooks-distance','Regression Cook distance','D = residual_i² h_i / [2 MSE (1−h_i)²]',(r,v)=>{const i=v[12]-1;if(!Number.isInteger(i)||i<0||i>5||r.mse<=1e-20)return NaN;const h=r.leverage(r.x[i]);return h<1-1e-12?r.residual[i]**2*h/(2*r.mse*(1-h)**2):NaN;},[index]],
 ['durbin-watson','Durbin–Watson residual statistic','DW = Σ(e_i−e_(i−1))² / SSE',r=>r.sse>1e-20?r.residual.slice(1).reduce((s,a,i)=>s+(a-r.residual[i])**2,0)/r.sse:NaN],
 ['residual-autocorrelation','Residual lag-one sum ratio','Lag ratio = Σ e_i e_(i−1) / SSE',r=>r.sse>1e-20?r.residual.slice(1).reduce((s,a,i)=>s+a*r.residual[i],0)/r.sse:NaN],
 ['mean-absolute-error','Regression mean absolute error','MAE = Σ |residual| / 6',r=>r.residual.reduce((s,a)=>s+Math.abs(a),0)/6],
 ['root-mean-square-error','Regression root mean square error','RMSE = sqrt(SSE/6)',r=>Math.sqrt(r.sse/6)],
 ['slope-interval-width','Slope interval half-width','Half-width = supplied critical value × SE(beta)',(r,v)=>v[12]*Math.sqrt(r.mse/r.xx),[critical]],
 ['intercept-interval-width','Intercept interval half-width','Half-width = supplied critical value × SE(alpha)',(r,v)=>v[12]*Math.sqrt(r.mse*r.leverage(0)),[critical]],
 ['prediction-interval-width','Individual prediction interval half-width','Half-width = supplied critical value × SE(prediction)',(r,v)=>v[13]*Math.sqrt(r.mse*(1+r.leverage(v[12]))),[prediction,critical]],
];
export const regressionTools:Tool[]=rows.map(([slug,name,formula,fn,extra=[],unit=''])=>({slug:'regression-'+slug,name,formula,fields:[...sample,...extra],unit,group:'Portfolio risk',description:'Six matched observations, ordinary least squares with an intercept and one predictor (four residual degrees of freedom). Conventional inference assumes independent, homoscedastic normal errors; no robust corrections or significance decisions. Paste responses first and matched predictors separately. Interval tools use a supplied critical value (default 2.776, approximately 95% two-sided with df=4). Constant predictors are undefined; residual lag ratio is not Pearson correlation.',pasteGroups:[{label:'Responses',start:0,count:6},{label:'Predictors',start:6,count:6}],calculate:v=>{const r=regression(v);return r?fn(r,v):NaN;}}));
