export type Matrix=number[][];
export const dot=(a:number[],b:number[])=>a.reduce((s,v,i)=>s+v*b[i],0);
export const normalize=(w:number[])=>{const s=w.reduce((a,b)=>a+b,0);return s>0?w.map(v=>v/s):[NaN,NaN,NaN];};
export const determinant=([a,b,c]:number[])=>1+2*a*b*c-a*a-b*b-c*c;
export function covariance3([a,b,c,x,y,z]:number[]):Matrix|undefined{
  if(Math.min(a,b,c)<=0||Math.max(Math.abs(x),Math.abs(y),Math.abs(z))>1||determinant([x,y,z])<=1e-10)return;
  return [[a*a,a*b*x,a*c*y],[a*b*x,b*b,b*c*z],[a*c*y,b*c*z,c*c]];
}
export const portfolioVariance=(w:number[],m:Matrix)=>dot(w,m.map(row=>dot(row,w)));
export function minimumVariance(m:Matrix):number[]{
  const a=m.map(row=>[...row,1]);
  for(let col=0;col<3;col++){
    let pivot=col;for(let i=col+1;i<3;i++)if(Math.abs(a[i][col])>Math.abs(a[pivot][col]))pivot=i;
    [a[col],a[pivot]]=[a[pivot],a[col]];
    if(Math.abs(a[col][col])<1e-14)return [NaN,NaN,NaN];
    const scale=a[col][col];for(let j=col;j<4;j++)a[col][j]/=scale;
    for(let i=0;i<3;i++)if(i!==col){const factor=a[i][col];for(let j=col;j<4;j++)a[i][j]-=factor*a[col][j];}
  }
  return normalize(a.map(row=>row[3]));
}
export function riskParity(m:Matrix):number[]{
  const x=m.map((r,i)=>1/Math.sqrt(r[i]));
  for(let iteration=0;iteration<1000;iteration++){
    let change=0;
    for(let i=0;i<3;i++){
      const b=dot(m[i],x)-m[i][i]*x[i],rad=Math.sqrt(b*b+4*m[i][i]);
      const next=b>=0?2/(b+rad):(rad-b)/(2*m[i][i]);
      change=Math.max(change,Math.abs(next-x[i]));x[i]=next;
    }
    if(change<1e-11)return normalize(x);
  }
  return [NaN,NaN,NaN];
}
