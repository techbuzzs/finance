// Fixed examples for every third-batch tool. Currency and percentage units are intentional.
// Expressions below evaluate fixed hand-calculated examples, not production functions.
export const expectedDefaults = {
  'return-on-equity':12, 'return-on-assets':6, 'asset-turnover':1.5, 'equity-multiplier':2,
  'dupont-roe':12, 'net-profit-margin':4, 'ebitda-margin':20, 'net-debt':600,
  'net-debt-ebitda':2, 'debt-to-equity':.8, 'debt-to-capital':40, 'earnings-per-share':2,
  'price-earnings':15, 'price-book':1.5, 'price-sales':.5, 'dividend-yield':5,
  'dividend-payout':40, 'earnings-retention':60, 'sustainable-growth':7.2,
  'free-cash-flow-to-equity':110, 'net-working-capital':200, 'inventory-turnover':6,
  'receivables-turnover':12, 'payables-turnover':5, 'days-inventory':60,
  'days-sales-outstanding':30, 'days-payable-outstanding':72, 'enterprise-ebitda':8,
  'earnings-yield':5, 'book-value-per-share':20,
  'property-net-operating-income':18000, 'property-cap-rate':6, 'property-gross-rent-yield':8,
  'property-cash-on-cash':8, 'property-gross-rent-multiplier':12.5, 'property-operating-expense-ratio':25,
  'property-vacancy-loss':1200, 'property-break-even-occupancy':75, 'property-sale-net-proceeds':130000,
  'property-equity':75000, 'property-debt-yield':8,
  'annual-to-monthly-effective':.9488792934583, 'monthly-to-annual-effective':12.68250301319698,
  'nominal-to-continuous':11.9403970238017, 'continuous-to-effective':5.1271096376024,
  'simple-interest-amount':12500,
  'discounted-payback-constant':Math.log(1.5)/Math.log(1.1),
  'loan-payoff-months':Math.log(10/9)/Math.log(1.01),
  // Acceleration benchmark is calculated by the independent month-by-month ledger below.
  'loan-extra-payment-interest-savings':acceleratedLoanSavings(10000,.01,24,100),
  'refinance-break-even':20, 'interest-only-payment':500,
  'retirement-withdrawal-years':Math.log(3)/Math.log(1.04),
  'escalating-deposit-future-value':growingDepositsLedger(),
  'mortgage-points-break-even':40, 'blended-loan-interest-rate':8,
  'bond-clean-price':100, 'bond-coupon-payment':30, 'bond-cash-settlement':102000,
  'bond-capital-gain-to-par':30, 'bond-approximate-ytm':80/13,
  'bond-yield-to-call':100*60/1020, 'bond-spread-to-benchmark':200,
  'bond-portfolio-duration':5.6, 'bond-dollar-duration':500000, 'bond-target-duration-weight':50,
  'zero-bond-macaulay-duration':5, 'zero-bond-convexity':27.5/1.025**2,
  'perpetuity-bond-price':1000, 'perpetuity-macaulay-duration':21,
  'bond-realized-compound-yield':10, 'discount-to-bond-equivalent-yield':1825/351,
  'bond-inflation-adjusted-principal':1200,
  'bond-coupon-reinvestment-value':50*(1+1.05+1.05**2+1.05**3+1.05**4),
  'bond-repo-interest':12500/3, 'bond-haircut-cash':950000,
  'trade-expectancy':80, 'break-even-win-probability':100/3, 'profit-factor':2, 'payoff-ratio':2,
  'risk-reward-target':115, 'consecutive-loss-drawdown':18.292719311245,
  'loss-streak-probability':6.4, 'annualized-tracking-error':Math.sqrt(12),
  'beta-from-covariance':.6, 'correlation-from-covariance':.6, 'active-share-two-assets':20,
  'portfolio-turnover-two-assets':15, 'two-asset-covariance':.012,
  'diversification-ratio':Math.sqrt(2), 'two-asset-risk-contribution':80,
  'fx-bid-ask-spread-bps':200/1.11, 'fx-round-trip-spread-loss':10000/56,
  'fx-execution-shortfall':200, 'fx-partially-hedged-proceeds':11300,
  'fx-deposit-carry-return':9.2, 'fx-triangular-cycle-return':2,
  'fx-unhedged-home-return':15.5, 'fx-forward-simple-rates':1.26/1.03,
  'fx-forward-points-to-outright':1.1025, 'futures-tick-value':12.5,
  'futures-notional-exposure':1250000, 'futures-implied-financing':6,
  'equity-futures-cash-dividend-fair-value':5050, 'futures-calendar-spread-pnl':3000,
  'commodity-storage-cash-carry':82*Math.exp(.05),
  'rate-basis-points-conversion':25, 'continuous-forward-from-zero-rates':6,
  'forward-discount-ratio':.9375, 'simple-rate-to-continuous':200*Math.log(1.025),
  'continuous-rate-to-simple':200*(Math.exp(.025)-1), 'deposit-maturity-interest':1250,
  'fra-strike-from-settlement':4.985, 'payer-swap-pv-from-par-rate':40000, 'swap-coupon-bpv':400,
  'ois-compounded-flat-interest':dailyDepositLedger(),
  'default-intensity-from-probability':-20*Math.log(.9),
  'marginal-default-probability':100*(Math.exp(-.02)-Math.exp(-.04)),
  'credit-unexpected-loss-single':60000*Math.sqrt(.0384),
  'discounted-credit-expected-loss':2400/Math.exp(.05), 'cds-upfront-spread-approximation':20000,
};

// Independent cash-flow ledgers exercise final stub payment handling and compounding timing.
export function acceleratedLoanSavings(principal, monthlyRate, term, extra) {
  const discountSum=Array.from({length:term},(_,i)=>(1+monthlyRate)**(-i-1)).reduce((a,b)=>a+b,0);
  const installment=principal/discountSum;
  let remaining=principal, paid=0;
  for (let month=0;month<term && remaining>1e-8;month++) {
    const due=remaining*(1+monthlyRate);
    const cash=Math.min(due,installment+extra);
    remaining=due-cash;
    paid+=cash;
  }
  return term*installment-paid;
}
function growingDepositsLedger() {
  let balance=0, deposit=1000;
  for(let year=0;year<10;year++) { balance=balance*1.06+deposit; deposit*=1.03; }
  return balance;
}
function dailyDepositLedger() {
  let balance=1000000;
  for(let day=0;day<30;day++) balance+=balance*.05/360;
  return balance-1000000;
}
