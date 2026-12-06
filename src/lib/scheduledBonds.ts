export type Payment={time:number;principal:number;interest:number};
export function bondSchedule(kind:string,v:number[]):Payment[]|undefined {
 const [face,coupon,years,frequency,growth]=v;
 if(face<=0||coupon<0||!Number.isInteger(years)||!Number.isInteger(frequency)||years<1||years>30||frequency<1||frequency>12)return;
 const n=years*frequency,r=coupon/100/frequency;let balance=face;
 const level=r===0?face/n:face*r/(-Math.expm1(-n*Math.log1p(r)));
 const flows:Payment[]=[];
 for(let k=1;k<=n;k++){
  let principal=0,interest=0;
  if(kind==='equal-principal'){interest=balance*r;principal=k===n?balance:face/n;balance-=principal;}
  if(kind==='level-payment'){interest=balance*r;principal=k===n?balance:level-interest;balance-=principal;}
  if(kind==='escalating-coupon'){interest=face*r*(1+growth/100)**((k-1)/frequency);principal=k===n?face:0;}
  if(kind==='indexed-principal'){const index=(1+growth/100)**(k/frequency);interest=face*index*r;principal=k===n?face*index:0;}
  flows.push({time:k/frequency,principal,interest});
 }
 return flows;
}
export function schedulePrice(flows:Payment[],yieldPercent:number,frequency:number){return flows.reduce((s,c)=>s+(c.principal+c.interest)*Math.exp(-c.time*frequency*Math.log1p(yieldPercent/100/frequency)),0);}
