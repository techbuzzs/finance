"""Independent default-case fixtures; standard-library statistics and erf, no app imports.
Regenerate with Python 3.10+: python scripts/generate-batch-five-fixtures.py
Normal production tests read the committed JSON and do not require Python.
"""
import json
import math
import statistics as st
from pathlib import Path

expected = {
    'call-intrinsic-value':10,'put-intrinsic-value':10,'call-time-value':5,'put-time-value':5,
    'long-call-break-even':108,'long-put-break-even':92,'option-forward-moneyness':math.log(1.1),
    'put-call-parity-residual':0,'european-call-lower-bound':10,'european-call-upper-bound':100,
    'european-put-lower-bound':10,'european-put-upper-bound':100,'option-elasticity':6,
    'option-delta-hedge-shares':-600,'option-dollar-delta-exposure':60000,'option-position-vega':400,
    'option-position-theta':-50,'option-gamma-hedge-contracts':-25,'option-vega-hedge-contracts':-20,
    'option-gamma-rebalance-shares':-100,
    'tax-effective-rate':20,'tax-two-bracket-liability':11000,'tax-deduction-savings':2500,
    'tax-credit-net-liability':3000,'tax-loss-offset-scenario':1400,'tax-loss-carryforward-balance':7000,
    'tax-deferred-account-net-value':80000,'tax-investment-gain-net-value':116000,
    'tax-dividend-net-income':850,'tax-gross-dividend-target':1000,'fee-tiered-turnover':125,
    'fee-minimum-commission':5,'fee-capped-commission':20,'fee-performance-high-water-mark':4000,
    'fee-entry-exit-investment':10781.1,'fee-custody-proration':50,'fee-adviser-flat-plus-assets':1500,
    'margin-short-stock-equity':4000,'margin-long-stock-equity':6000,'margin-interest-day-count':100,
    'budget-housing-cost-ratio':25,'budget-total-debt-income':35,'budget-disposable-income':1500,
    'budget-net-worth':300000,'budget-liquid-net-worth':60000,'budget-emergency-fund-target':18000,
    'budget-emergency-fund-shortfall':8000,'budget-savings-months-no-return':15,
    'retirement-income-replacement':75,'retirement-annual-income-gap':35000,'retirement-years-to-target-age':25,
    'retirement-pension-flat-accrual':27000,'retirement-pension-commutation':100000,
    'retirement-social-income-delay':24800,'retirement-delay-break-even':12.5,'loan-flat-rate-interest':1800,
    'loan-flat-rate-payment':11800/36,'loan-origination-net-proceeds':9700,'loan-prepayment-penalty':500,
    'loan-debt-consolidation-payment-saving':150,
    'bond-coupon-frequency-conversion':6,'bond-flat-price-discount-percent':5,'bond-reinvestment-income-gap':-200,
    'bond-floating-coupon':1250,'bond-floored-floating-coupon':0,'bond-capped-floating-coupon':1250,
    'bond-collared-floating-coupon':1250,'bond-step-up-coupon-income':260,'bond-amortizing-next-principal':5000,
    'bond-amortizing-remaining-face':75000,'bond-amortizing-interest-payment':2250,
    'bond-sinking-fund-principal':100000,'bond-conversion-value':900,'bond-conversion-premium':10,
    'bond-parity-stock-price':50,'bond-conversion-ratio':20,'bond-issue-proceeds-net':960200,
    'bond-tender-premium-cash':3000,'bond-dollar-convexity':3000000,'bond-convexity-only-pnl':150,
}

a=[5,-2,3,-4,1,2]
b=[3,-1,2,-2,1,1]
wealth=[1.0]
for x in a: wealth.append(wealth[-1]*(1+x/100))
dd=[100*(1-v/max(wealth[:i+1])) for i,v in enumerate(wealth) if i]
total=wealth[-1]
m=st.mean(a)
m2=st.pvariance(a)
positive=[v for v in a if v>0]
negative=[v for v in a if v<0]
series={
    'mean':m,'median':st.median(a),'sample-volatility':st.stdev(a),'sample-variance':st.variance(a),
    'annualized-volatility':st.stdev(a)*math.sqrt(12),'geometric-mean':100*(total**(1/6)-1),
    'total-return':100*(total-1),'annualized-return':100*(total**2-1),
    'best-month':5,'worst-month':-4,'range':9,'mean-absolute-deviation':st.mean(abs(v-m) for v in a),
    'root-mean-square':math.sqrt(st.mean(v*v for v in a)),
    'moment-skewness':st.mean((v-m)**3 for v in a)/m2**1.5,
    'excess-kurtosis':st.mean((v-m)**4 for v in a)/m2**2-3,
    'downside-deviation':math.sqrt(20/6),'upside-deviation':math.sqrt(39/6),
    'positive-month-rate':200/3,'average-positive-month':2.75,'average-negative-month':-3,
    'conditional-gain-loss-ratio':11/12,'return-gain-loss-sum-ratio':11/6,
    'historical-var-80':2,'historical-tail-mean-80':3,'maximum-drawdown':max(dd),
    'ulcer-index':math.sqrt(st.mean(v*v for v in dd)),
    'calmar-ratio':100*(total**2-1)/max(dd),'longest-winning-streak':2,'longest-losing-streak':1,
    'lag-one-correlation':st.correlation(a[:-1],a[1:]),
}
expected.update({'series-'+key:value for key,value in series.items()})
beta=st.covariance(a,b)/st.variance(b)
active=[x-y for x,y in zip(a,b)]
paired={
    'beta':beta,'alpha':st.mean(a)-beta*st.mean(b),'correlation':st.correlation(a,b),
    'r-squared':100*st.correlation(a,b)**2,'covariance':st.covariance(a,b),
    'tracking-error':st.stdev(active),'information-ratio':st.mean(active)/st.stdev(active),
    'upside-capture':100*11/7,'downside-capture':200,
    'relative-wealth-return':100*(math.prod(1+x/100 for x in a)/math.prod(1+x/100 for x in b)-1),
}
expected.update({'paired-'+key:value for key,value in paired.items()})
pv=[250/(1.1**i) for i in range(1,6)]
low,high=0.0,1.0
for _ in range(100):
    mid=(low+high)/2
    value=sum(250/(1+mid)**i for i in range(1,6))-1000
    if value>0: low=mid
    else: high=mid
discounted=[250/1.05**i for i in range(1,6)]
cash={
    'npv':sum(pv)-1000,'irr':100*(low+high)/2,
    'mirr':100*((sum(250*1.1**i for i in range(5))/1000)**.2-1),
    'simple-payback':4,'discounted-payback':4+(1000-sum(discounted[:4]))/discounted[4],
    'profitability-index':sum(pv)/1000,'receipt-duration':sum(i*v for i,v in enumerate(pv,1))/sum(pv),
    'net-cash-profit':250,'receipt-modified-duration':sum(i*v for i,v in enumerate(pv,1))/sum(pv)/1.1,
    'reinvested-receipt-value':sum(250*1.1**i for i in range(5)),
}
expected.update({'cashflows-'+key:value for key,value in cash.items()})
N=lambda x:(1+math.erf(x/math.sqrt(2)))/2
phi=lambda x:math.exp(-x*x/2)/math.sqrt(2*math.pi)
D=math.exp(-.05)
for model in ['black','normal']:
    for side,name in [(1,'call'),(-1,'put')]:
        if model=='black':
            price=D*side*100*(N(side*.1)-N(-side*.1))
            delta=D*side*N(side*.1)
            theta=(-D*100*phi(.1)*.2/2+.05*price)/365
        else:
            price=D*5*phi(0)
            delta=D*side*.5
            theta=(-D*5*phi(0)/2+.05*price)/365
        for metric,value in [('value',price),('delta',delta),('theta',theta),('rho',-.01*price)]:
            expected[f'forward-{model}-{name}-{metric}']=value
    expected[f'forward-{model}-gamma']=D*phi(.1)/20 if model=='black' else D*phi(0)/5
    expected[f'forward-{model}-vega']=D*phi(.1) if model=='black' else D*phi(0)

assert len(expected)==150,len(expected)
assert all(math.isfinite(v) for v in expected.values())
target=Path(__file__).with_name('batch-five-fixtures.json')
target.write_text(json.dumps(expected,indent=2,sort_keys=True)+'\n',encoding='utf-8')
print(f'Generated {len(expected)} independent fixed-case benchmarks.')
