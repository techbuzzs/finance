import type {Field,Tool} from './catalog';
import {normalCdf,normalPdf,option} from './models';
const field=(name:string,initial:number,min:number,max:number,step=.01):Field=>({name,initial,min,max,step});
const outputs=['call-value','put-value','call-delta','put-delta','gamma','vega','call-theta','put-theta','call-rho','put-rho'] as const;
export const forwardModels:Tool[]=(['black','normal'] as const).flatMap(model=>outputs.map(output=>{
  const normal=model==='normal',theta=output.endsWith('theta'),rho=output.endsWith('rho'),vega=output==='vega';
  return {
    slug:`forward-${model}-${output}`,name:`${normal?'Bachelier':'Black-76'} forward ${output.replace('-',' ')}`,
    group:'Rates & credit derivatives',
    description:`European option on a fixed forward price, cash discounted at a continuous rate. ${normal?'Normal volatility is in absolute forward units per square-root year; negative forwards and strikes are supported.':'Lognormal volatility is a percentage; forward and strike must be positive.'} ${theta?'Theta holds the forward fixed and is per calendar day.':rho?'Rho holds the forward fixed and is per rate percentage point.':vega?normal?'Vega is per one absolute volatility unit.':'Vega is per one volatility percentage point.':'No annuity or notional multiplier is applied.'}`,
    formula:normal?`Bachelier ${output}: V = D[side(F−K)N(side d)+σ√T φ(d)], d=(F−K)/(σ√T)`:`Black-76 ${output}: V = D × side[F N(side d1)−K N(side d2)]`,
    fields:[field('Forward price',100,normal?-1e6:.01,1e6),field('Strike',100,normal?-1e6:.01,1e6),field(normal?'Normal volatility (absolute units)':'Lognormal volatility (%)',normal?5:20,.01,normal?1e5:300),field('Years',1,.01,50),field('Continuous discount rate (%)',5,-50,100)],
    unit:theta?'/ day':rho?'/ rate point':vega?normal?'/ absolute vol unit':'/ vol point':'',
    calculate:([f,k,v,t,r]:number[])=>{
      const side:1|-1=output.startsWith('put')?-1:1,discount=Math.exp(-r*t/100),sd=v*Math.sqrt(t),d=(f-k)/sd;
      const black=normal?undefined:option(f,k,v/100,t,r/100,r/100,side);
      const price=normal?Math.max(0,discount*(side*(f-k)*normalCdf(side*d)+sd*normalPdf(d))):black!.pv;
      if(output.endsWith('value'))return price;
      if(output.endsWith('delta'))return normal?discount*side*normalCdf(side*d):black!.delta;
      if(output==='gamma')return normal?discount*normalPdf(d)/sd:black!.gamma;
      if(vega)return normal?discount*Math.sqrt(t)*normalPdf(d):black!.vega;
      if(rho)return -t*price/100;
      return normal?(-discount*v*normalPdf(d)/(2*Math.sqrt(t))+r/100*price)/365:black!.theta;
    },
  };
}));
