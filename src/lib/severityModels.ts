// Nonnegative loss severity, with no frequency model or parameter fitting.
import {normalCdf} from './models';
export type Severity={mean:number; survival:(x:number)=>number; excess:(x:number)=>number; quantile:(p:number)=>number};
export function severity(kind:string,p:number[]):Severity|undefined {
  const [a,b]=p;
  if(kind==='exponential'&&a>0)return {mean:a,survival:x=>Math.exp(-Math.max(0,x)/a),excess:x=>a*Math.exp(-Math.max(0,x)/a),quantile:q=>-a*Math.log1p(-q)};
  if(kind==='uniform'&&a>=0&&b>a)return {mean:(a+b)/2,survival:x=>x<a?1:x>=b?0:(b-x)/(b-a),excess:x=>x<a?(a+b)/2-x:x>=b?0:(b-x)**2/(2*(b-a)),quantile:q=>a+(b-a)*q};
  if(kind==='pareto'&&a>0&&b>1)return {mean:b*a/(b-1),survival:x=>x<a?1:(a/x)**b,excess:x=>x<a?b*a/(b-1)-x:a/(b-1)*(a/x)**(b-1),quantile:q=>a*Math.exp(-Math.log1p(-q)/b)};
  if(kind==='lomax'&&a>0&&b>1)return {mean:a/(b-1),survival:x=>Math.exp(-b*Math.log1p(x/a)),excess:x=>a/(b-1)*Math.exp((1-b)*Math.log1p(x/a)),quantile:q=>a*Math.expm1(-Math.log1p(-q)/b)};
  if(kind==='lognormal'&&a>0&&b>0){
    // a is median, b is standard deviation of log loss (not percentage volatility).
    const mean=a*Math.exp(b*b/2),survival=(x:number)=>x<=0?1:normalCdf(-Math.log(x/a)/b);
    return {mean,survival,excess:x=>x<=0?mean:Math.max(0,mean*normalCdf((b*b-Math.log(x/a))/b)-x*survival(x)),quantile:q=>{
      let lo=-9,hi=9;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(normalCdf(mid)<q)lo=mid;else hi=mid;}return a*Math.exp(b*(lo+hi)/2);
    }};
  }
}
