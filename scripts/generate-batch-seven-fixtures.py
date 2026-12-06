"""Independent defaults: Python statistics/erf and explicit monthly cash flows.
No production TypeScript is imported. Run only to intentionally regenerate fixtures.
"""
import json
import math
import statistics as st
from pathlib import Path

out = {}
normal = st.NormalDist()
def save(prefix, values):
    out.update({prefix + key: value for key, value in values.items()})

# Survival integrals for the stated severity families. Lognormal uses Python erf.
for kind in ['exponential', 'uniform', 'pareto', 'lomax', 'lognormal']:
    if kind == 'exponential':
        mean = 1000
        survival = lambda d: math.exp(-d / 1000)
        excess = lambda d: 1000 * survival(d)
        q = -1000 * math.log(.05)
    elif kind == 'uniform':
        mean = 1000
        survival = lambda d: max(0, 1 - d / 2000)
        excess = lambda d: max(2000 - d, 0) ** 2 / 4000
        q = 1900
    elif kind == 'pareto':
        mean = 750
        survival = lambda d: 1 if d < 500 else (500 / d) ** 3
        excess = lambda d: 750 - d if d < 500 else 500**3 / (2 * d**2)
        q = 500 * .05**(-1/3)
    elif kind == 'lomax':
        mean = 500
        survival = lambda d: (1000 / (1000 + d))**3
        excess = lambda d: 500 * (1000 / (1000 + d))**2
        q = 1000 * (.05**(-1/3) - 1)
    else:
        mean = 1000 * math.exp(.125)
        survival = lambda d: normal.cdf(-math.log(d/1000)/.5)
        excess = lambda d: mean * normal.cdf((.25-math.log(d/1000))/.5) - d * survival(d)
        q = 1000 * math.exp(.5 * normal.inv_cdf(.95))
    save('severity-'+kind+'-', {'quantile':q, 'exceedance':100*survival(1000),
         'stop-loss':excess(1000), 'limited-mean':mean-excess(1000),
         'tail-mean':q+excess(q)/.05, 'layer':excess(1000)-excess(2000)})

y = [2,-1,4,1,-3,5]
x = [1,-1,2,0,-2,3]
fit = st.linear_regression(x,y)
errors = [a-fit.intercept-fit.slope*b for a,b in zip(y,x)]
sse = math.fsum(a*a for a in errors)
xx = st.variance(x)*5
yy = st.variance(y)*5
variance = sse/4
def h(z): return 1/6+(z-st.mean(x))**2/xx
slope_se = math.sqrt(variance/xx)
intercept_se = math.sqrt(variance*h(0))
pred_se = math.sqrt(variance*(1+h(1.5)))
save('regression-', {
    'sse':sse, 'residual-deviation':math.sqrt(variance),
    'slope-standard-error':slope_se, 'intercept-standard-error':intercept_se,
    'slope-t':fit.slope/slope_se, 'intercept-t':fit.intercept/intercept_se,
    'adjusted-r-squared':100*(1-variance/(yy/5)),
    'f-statistic':fit.slope**2*xx/variance,
    'predicted-response':fit.intercept+fit.slope*1.5,
    'mean-response-error':math.sqrt(variance*h(1.5)), 'prediction-error':pred_se,
    'observation-leverage':h(x[2]),
    'cooks-distance':errors[2]**2*h(x[2])/(2*variance*(1-h(x[2]))**2),
    'durbin-watson':sum((b-a)**2 for a,b in zip(errors,errors[1:]))/sse,
    'residual-autocorrelation':sum(a*b for a,b in zip(errors,errors[1:]))/sse,
    'mean-absolute-error':st.mean(abs(a) for a in errors),
    'root-mean-square-error':math.sqrt(sse/6),
    'slope-interval-width':2.776*slope_se, 'intercept-interval-width':2.776*intercept_se,
    'prediction-interval-width':2.776*pred_se,
})

def pv(payment,n): return math.fsum(payment/1.005**i for i in range(1,n+1))
terminal = 1/1.005**60
# Explicit ledger independently checks the current-principal split.
balance = pv(1600,60)
opening = balance
for _ in range(12): balance = balance*1.005-1600
save('lease-', {
    'arrears-liability':pv(1000,60), 'advance-liability':sum(1000/1.005**i for i in range(60)),
    'residual-payment':(100000-20000*terminal)/pv(1,60),
    'implied-residual':(100000-pv(1600,60))/terminal,
    'net-investment':pv(1600,60)+20000*terminal,
    'first-interest':400, 'first-principal':1200,
    'remaining-liability':balance, 'total-finance-charge':96000-pv(1600,60),
    'current-principal':opening-balance, 'noncurrent-principal':balance,
    'straight-line-rent':1900, 'prepaid-rent':9000, 'accrued-rent':4800,
    'initial-use-asset':81000, 'use-asset-amortization':1350, 'asset-write-down':15000,
    'modification-change':pv(200,60), 'guarantee-pv':5000*terminal,
    'deposit-opportunity-cost':10000*(1-terminal), 'purchase-option-pv':20000*terminal,
    'lease-versus-buy':pv(1700,60)-100000+20000*terminal,
    'excess-distance':600, 'early-exit':2000, 'money-factor-payment':12000/36+96,
    'money-factor-apr':4.8, 'adjusted-capital':30000, 'rent-tax':540,
    'all-in-cost':31300,
    'rent-escalation-pv':sum(1000*1.03**((i-1)//12)/1.005**i for i in range(1,61)),
})
save('execution-', {
    'three-fill-vwap':100.25, 'buy-implementation-shortfall':620,
    'sell-implementation-shortfall':-580, 'buy-opportunity-cost':200,
    'fill-rate':80, 'participation':4, 'effective-spread':20,
    'realized-spread':10, 'price-impact':10, 'two-level-buy-cost':15050,
    'budget-units':100, 'venue-cost-saving':10, 'minimum-commission':2,
    'capped-commission':50, 'tiered-commission':12.5, 'maker-taker-charge':0,
    'fill-dispersion':math.sqrt(.6875), 'round-trip-net':190, 'clearing-charge':7,
    'spread-capture':200,
})
assert len(out)==100
assert all(math.isfinite(value) for value in out.values())
Path(__file__).with_name('batch-seven-fixtures.json').write_text(json.dumps(out,indent=2)+'\n',encoding='utf-8')
print('Generated 100 independent seventh-batch default fixtures.')
