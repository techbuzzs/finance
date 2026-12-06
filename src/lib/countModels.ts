export function countProbabilities(kind:string,v:number[]):number[]|undefined {
 const [a,b,c]=v;const integer=(x:number)=>Number.isInteger(x)&&x>=0;
 const choose=(n:number,k:number)=>{if(k<0||k>n)return -Infinity;let s=0;for(let i=1;i<=Math.min(k,n-k);i++)s+=Math.log(n-i+1)-Math.log(i);return s;};
 let result:number[]=[];
 if(kind==='binomial'){
  if(!integer(a)||a>100||b<0||b>100)return;
  const p=b/100;result=Array.from({length:a+1},(_,k)=>p===0?+(k===0):p===1?+(k===a):Math.exp(choose(a,k)+k*Math.log(p)+(a-k)*Math.log1p(-p)));
 } else if(kind==='hypergeometric'){
  if(!integer(a)||!integer(b)||!integer(c)||a<1||a>200||b>a||c>a)return;
  result=Array.from({length:c+1},(_,k)=>Math.exp(choose(b,k)+choose(a-b,c-k)-choose(a,c)));
 } else if(kind==='poisson'){
  if(a<0||a>100)return;result=[Math.exp(-a)];for(let k=1;k<=2000;k++)result.push(result[k-1]*a/k);
 } else {
  const r=kind==='geometric'?1:a,p=(kind==='geometric'?a:b)/100;
  if(!integer(r)||r<1||r>20||p<.1||p>1)return;
  result=[p**r];for(let k=1;k<=2000;k++)result.push(result[k-1]*(k+r-1)/k*(1-p));
 }
 const mass=result.reduce((s,p)=>s+p,0);if(Math.abs(mass-1)>1e-10)return;
 return result.map(p=>p/mass);
}
