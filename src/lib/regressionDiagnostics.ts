export function regression(v:number[]) {
 const y=v.slice(0,6),x=v.slice(6,12),mx=x.reduce((a,b)=>a+b,0)/6,my=y.reduce((a,b)=>a+b,0)/6;
 const xx=x.reduce((s,a)=>s+(a-mx)**2,0),yy=y.reduce((s,a)=>s+(a-my)**2,0);
 if(!(xx>1e-16))return;
 const beta=x.reduce((s,a,i)=>s+(a-mx)*(y[i]-my),0)/xx,alpha=my-beta*mx;
 const residual=y.map((a,i)=>a-alpha-beta*x[i]),sse=residual.reduce((s,a)=>s+a*a,0),mse=sse/4;
 const leverage=(z:number)=>1/6+(z-mx)**2/xx;
 return {x,y,mx,my,xx,yy,beta,alpha,residual,sse,mse,leverage};
}
