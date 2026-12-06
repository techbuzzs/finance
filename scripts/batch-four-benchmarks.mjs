// Fixed numerical examples and independent reference calculations for the fourth batch.
const pvFive=[1,2,3,4,5].reduce((sum,t)=>sum+1/1.1**t,0);
export const expectedFourth={
  'cl-token-zero-amount':1000/6,'cl-token-one-amount':1000,'cl-position-value':5000/3,
  'cl-liquidity-from-token-zero':600,'cl-liquidity-from-token-one':1000,'cl-balanced-liquidity':600,
  'cl-range-price-width':800,'defi-borrow-utilization':80,'defi-supply-apr':7.2,'defi-kink-borrow-rate':20,
  'defi-borrow-interest':200,'defi-net-carry':400,'defi-borrow-headroom':4000,'defi-collateral-withdrawable':1250,
  'defi-liquidation-repayment':5000,'defi-liquidator-collateral':52.5,'defi-health-price-shock':1.2,
  'defi-reserve-revenue':10000,'amm-post-swap-spot':2000000/12100,'amm-minimum-received':990,
  'amm-proportional-deposit-token-one':2000,'amm-lp-tokens-minted':100,'amm-lp-redemption-value':10000,
  'token-fully-diluted-value':2000000,'token-circulating-market-cap':800000,'token-unlock-float-increase':25,
  'token-vesting-released':3750,'staking-validator-commission':90,'staking-slashing-loss':50,'bridge-net-received':997,
  'saas-monthly-recurring-revenue':50000,'saas-annual-recurring-revenue':600000,'saas-net-revenue-retention':105,
  'saas-gross-revenue-retention':85,'saas-logo-churn':2,'saas-monthly-to-annual-churn':21.52832762652,
  'saas-customer-lifetime':50,'saas-customer-acquisition-cost':500,'saas-ltv-cac-ratio':3,
  'saas-burn-multiple':1.5,'saas-cash-runway':12,'saas-quick-ratio':10/3,'saas-net-new-mrr':3500,
  'saas-average-revenue-per-account':50,'saas-expansion-rate':20,'saas-revenue-per-employee':100000,
  'saas-sales-efficiency':1.5,'saas-cac-budget':100000,'saas-cohort-survivors':810,
  'saas-discounted-customer-ltv':4000/3,'business-unit-contribution':20,'business-contribution-margin-ratio':40,
  'business-break-even-revenue':250000,'business-target-profit-units':6000,'business-margin-of-safety':100/6,
  'business-operating-leverage':2,'business-financial-leverage':1.25,'business-markup-price':50,
  'business-margin-target-price':50,'business-discount-volume-hurdle':100/3,
  'project-level-cashflow-npv':3000*pvFive-10000,'project-profitability-index':1.2,
  'project-equivalent-annual-value':2000/pvFive,'project-simple-payback':4,
  'project-terminal-salvage-pv':5000/1.1**5,'project-after-tax-salvage':4500,'project-operating-cash-flow':3250,
  'project-incremental-working-capital':15000,'project-capital-recovery-factor':1/pvFive,
  'project-equivalent-annual-cost':(10000-2000/1.1**5)/pvFive+1000,
  'project-benefit-cost-ratio':1.5,'project-npv-break-even-revenue':4000,
  'depreciation-straight-line':1800,'depreciation-book-value':6400,'depreciation-double-declining':2400,
  'depreciation-sum-years-digits':2400,'depreciation-units-production':1800,'depreciation-tax-shield':500,
  'valuation-pre-money':1000000,'valuation-post-money':1200000,'valuation-investor-ownership':100/6,
  'valuation-round-share-price':10,'valuation-new-shares':20000,'valuation-founder-dilution':64,
  'valuation-exit-equity-proceeds':1750000,'valuation-investment-moic':3,'valuation-distributed-to-paid-in':1.5,
  'valuation-residual-to-paid-in':.8,'valuation-carried-interest':16000,'valuation-management-fee':10000,
  'probability-at-least-one-default':18.292719311245,'probability-all-default':.8,
  'binomial-expected-default-count':2,'binomial-default-count-deviation':4,
  'poisson-no-event-probability':100/Math.exp(2),'poisson-exactly-one-event':200/Math.exp(2),
  'expected-insurance-claim':2000,'insurance-deductible-payout':15000,'insurance-coinsurance-payout':14400,
  'insurance-loss-ratio':60,'insurance-expense-ratio':25,'insurance-combined-ratio':85,
  'insurance-pure-premium':50,'insurance-loaded-premium':150,'risk-two-scenario-expected-pnl':100,
  'risk-two-scenario-pnl-deviation':300*Math.sqrt(3),'risk-standard-error-mean':2,
  'risk-mean-confidence-half-width':3.92,'risk-sample-size-for-precision':385,'risk-coefficient-of-variation':20,
  'risk-z-score':1.5,'risk-cantelli-loss-bound':20,'risk-chebyshev-tail-bound':25,
  'risk-concentration-herfindahl-two':.58,'risk-effective-holdings-two':2,'risk-geometric-two-period-return':8,
  'risk-volatility-drag-approximation':2,'risk-approximate-log-growth':8,
  'risk-leveraged-return-after-funding':16,'risk-delta-gamma-pnl':210,
};
// Independently specify terminal payoffs; no imports from production option code or leg definitions.
const call=(s,k)=>Math.max(s-k,0),put=(s,k)=>Math.max(k-s,0);
export const referencePayoffs={
  'bull-call-spread':s=>call(s,90)-call(s,110),
  'bear-put-spread':s=>put(s,110)-put(s,90),
  'long-straddle':s=>call(s,100)+put(s,100),
  'long-strangle':s=>put(s,90)+call(s,110),
  'call-butterfly':s=>call(s,90)-2*call(s,100)+call(s,110),
  'call-condor':s=>call(s,80)-call(s,90)-call(s,110)+call(s,120),
  'short-iron-condor':s=>put(s,80)-put(s,90)-call(s,110)+call(s,120),
  'call-ratio-spread':s=>call(s,90)-2*call(s,110),
  'put-ratio-spread':s=>put(s,110)-2*put(s,90),
  'collar-overlay':s=>put(s,90)-call(s,110),
};
export function integratedValue(payoff,spot=100) {
  // One-year GBM with r=5%, q=2%, sigma=20%. Split at every payoff kink.
  const mu=.01, sigma=.2;
  const boundaries=[-10,...[80,90,100,110,120].map(k=>(Math.log(k/spot)-mu)/sigma).filter(z=>z>-10&&z<10),10].sort((a,b)=>a-b);
  const integrand=z=>payoff(spot*Math.exp(mu+sigma*z))*Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  let integral=0;
  for(let i=1;i<boundaries.length;i++) {
    const a=boundaries[i-1],b=boundaries[i],steps=800,h=(b-a)/steps;
    let sum=integrand(a)+integrand(b);
    for(let j=1;j<steps;j++) sum+=(j%2?4:2)*integrand(a+j*h);
    integral+=sum*h/3;
  }
  return integral*Math.exp(-.05);
}
