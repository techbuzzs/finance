export const sum=(x:number[])=>x.reduce((a,b)=>a+b,0);
export const mean=(x:number[])=>x.length?sum(x)/x.length:NaN;
export function variance(x:number[],sample=true){const m=mean(x);return sum(x.map(v=>(v-m)**2))/(x.length-(sample?1:0));}
export function covariance(x:number[],y:number[]){const a=mean(x),b=mean(y);return sum(x.map((v,i)=>(v-a)*(y[i]-b)))/(x.length-1);}
export function correlation(x:number[],y:number[]){const v=variance(x)*variance(y);return v>0?Math.max(-1,Math.min(1,covariance(x,y)/Math.sqrt(v))):NaN;}
export const compound=(x:number[])=>x.reduce((v,r)=>v*(1+r/100),1);
export function quantile(x:number[],p:number){const a=[...x].sort((a,b)=>a-b),i=(a.length-1)*p,j=Math.floor(i);return a[j]+(a[Math.min(j+1,a.length-1)]-a[j])*(i-j);}
export function drawdowns(x:number[]){let wealth=1,peak=1;return x.map(r=>{wealth*=1+r/100;peak=Math.max(peak,wealth);return 100*(1-wealth/peak);});}
export function streak(x:number[],positive:boolean){let best=0,run=0;for(const v of x){run=(positive?v>0:v<0)?run+1:0;best=Math.max(best,run);}return best;}
export function npv(flows:number[],r:number){return sum(flows.map((c,t)=>c/(1+r)**t));}
export function payback(flows:number[],r=0){if(flows[0]>=0||flows.slice(1).some(c=>c<0))return NaN;let balance=flows[0];for(let t=1;t<flows.length;t++){const c=flows[t]/(1+r)**t;if(balance+c>=0&&c>0)return t-1-balance/c;balance+=c;}return NaN;}
