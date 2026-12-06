"""Independent fixed examples for batch six. Python standard library; no production imports."""
import json
import math
from pathlib import Path
e={
 'invoice-early-payment-discount':200,'invoice-discount-forgone-apr':2/.98*365/20,
 'factoring-initial-advance':8000,'factoring-service-fee':120,'factoring-retained-reserve':2000,
 'factoring-final-reserve-release':1700,'invoice-financing-all-in-cost':8000*.12*30/365+100,
 'invoice-weighted-collection-days':50,'invoice-overdue-balance':10250,'import-landed-unit-cost':11.6,
 'inventory-economic-order-quantity':math.sqrt(500000),'inventory-orders-per-year':20,
 'inventory-order-cycle-days':18,'inventory-average-cycle-stock':350,'inventory-annual-holding-cost':700,
 'inventory-annual-ordering-cost':1000,'inventory-relevant-annual-cost':1500,
 'inventory-deterministic-reorder-point':600,'inventory-demand-safety-stock':99,
 'inventory-lead-time-safety-stock':330,'inventory-joint-uncertainty-stock':1.65*math.sqrt(42000),
 'inventory-eoq-cost-saving':1500-math.sqrt(2000000),
 'working-capital-inventory-release':10000,'working-capital-receivables-release':10000,
 'working-capital-payables-extension':15000,'working-capital-financing-charge':6000,
 'inventory-obsolescence-provision':10000,'inventory-markdown-revenue':40000,
 'trade-order-contribution':280,'trade-return-adjusted-revenue':44500,
 'equity-gordon-dividend-value':50,
 'equity-two-stage-dividend-value':sum(2*1.1**i/1.09**i for i in range(1,6))+2*1.1**5*1.03/.06/1.09**5,
 'equity-one-year-residual-income-value':1000+50/1.1,'corporate-return-on-invested-capital':15,
 'corporate-reinvestment-rate':40,'corporate-growth-from-reinvestment':6,'corporate-reinvestment-for-growth':60000,
 'corporate-after-tax-debt-cost':6,'equity-treasury-stock-dilution':5000,'equity-diluted-eps-options':100000/55000,
 'equity-buyback-eps':100000/47500,'equity-debt-funded-buyback-eps':94000/47500,
 'equity-all-stock-acquisition-eps':120000/55000,'equity-net-cash-per-share':4,'valuation-ev-to-sales':2,
 'valuation-price-to-free-cash-flow':10,'valuation-free-cash-flow-yield':10,'valuation-peg-ratio':2,
 'valuation-justified-forward-pe':40/6,'valuation-implied-equity-risk-premium':5,
 'corporate-segment-revenue-forecast':1080000,'corporate-incremental-profit':150000,
 'corporate-financial-break-even-ebit':40000,'corporate-common-income-after-preferred':85000,
 'corporate-operating-cash-flow-margin':15,'corporate-accruals-to-assets':-2,
 'corporate-cash-earnings-conversion':120,'equity-dividend-earnings-coverage':2.5,
 'equity-dividend-growth':10,'equity-dividend-cash-requirement':100000,
 'treasury-ending-cash-forecast':110000,'treasury-minimum-cash-funding-gap':20000,
 'treasury-credit-facility-headroom':300000,'treasury-unused-commitment-fee':1000,
 'treasury-two-balance-interest':90000/365,'treasury-earnings-credit':400,
 'treasury-compensating-balance-cost':10,'treasury-loan-sweep-balance':70000,
 'treasury-net-pool-balance':60000,'treasury-pooling-interest-benefit':3000,
 'treasury-liquidity-coverage-scenario':120,'treasury-stable-funding-scenario':110,
 'treasury-repo-collateral-call':2000,'treasury-collateral-two-asset-capacity':135000,
 'treasury-collateral-stress-shortfall':4500,'treasury-cash-buffer-days':20,
 'treasury-payment-delay-funding':20000,'treasury-deposit-break-cost':1600,
 'treasury-money-market-net-yield':4.7,'treasury-floating-debt-rate-shock':10000,
 'treasury-fixed-floating-mix-rate':5.8,'treasury-interest-budget':54000,
 'treasury-debt-maturity-share':20,'treasury-refinancing-rate-gap-cost':10000,
 'treasury-facility-all-in-interest':50000,'treasury-asset-liability-rate-gap':-200000,
 'treasury-net-interest-income-shock':2000,'treasury-deposit-retention-cost':1000,
 'treasury-hedged-interest-savings':10000,'treasury-forecast-error-percent':20,
}
# Shape prices and annual par coupons, with forwards independently differentiated below.
load=lambda x:(1-math.exp(-x))/x
zero={
 'linear-zero':lambda t:3+.2*t,
 'quadratic-zero':lambda t:3+.2*t+.01*t*t,
 'exponential-zero':lambda t:4-2*math.exp(-t/2),
 'nelson-siegel':lambda t:4-load(t/2)-math.exp(-t/2),
 'svensson':lambda t:4-load(t/2)-math.exp(-t/2)+.5*(load(t/5)-math.exp(-t/5)),
}
for name,z in zero.items():
    h=.00001
    forward=((5+h)*z(5+h)-(5-h)*z(5-h))/(2*h)
    discount=lambda t:math.exp(-t*z(t)/100)
    for metric,value in [('zero-rate',z(5)),('discount-factor',discount(5)),('instantaneous-forward',forward),('annual-par-coupon',100*(1-discount(5))/sum(discount(i) for i in range(1,6)))]:
        e[f'curve-{name}-{metric}']=value
w=[.4,.35,.25];sigma=[20,15,10];mu=[10,6,4]
var=sum((a*b)**2 for a,b in zip(w,sigma))
minw=[1/v**2 for v in sigma];minw=[v/sum(minw) for v in minw]
rp=[1/v for v in sigma];rp=[v/sum(rp) for v in rp]
minimum_sigma=math.sqrt(sum((a*b)**2 for a,b in zip(minw,sigma)))
min_return=sum(a*b for a,b in zip(minw,mu))
port={
 'three-asset-return':7.1,'three-asset-volatility':math.sqrt(var),
 'three-asset-diversification':sum(a*b for a,b in zip(w,sigma))/math.sqrt(var),
 'three-asset-concentration':.345,'three-asset-entropy':-sum(a*math.log(a) for a in w),
 'three-asset-risk-dispersion':100*(64-6.25)/var,'three-asset-weighted-correlation':0,
 'three-asset-minimum-variance-volatility':minimum_sigma,'three-asset-minimum-variance-return':min_return,
 'three-asset-minimum-variance-sharpe':(min_return-2)/minimum_sigma,
 'three-asset-risk-parity-volatility':math.sqrt(sum((a*b)**2 for a,b in zip(rp,sigma))),
 'three-asset-risk-parity-return':sum(a*b for a,b in zip(rp,mu)),
 'three-correlation-determinant':1,'implied-two-asset-correlation':.19,
 'target-volatility-risky-weight':50,'target-return-risky-weight':50,
 'target-return-leverage-with-funding':2,'quadratic-certainty-equivalent':4,'merton-risky-allocation':50,
 'three-asset-sharpe':5.1/math.sqrt(var),
}
e.update(port)
N=lambda x:(1+math.erf(x/math.sqrt(2)))/2
phi=lambda x:math.exp(-x*x/2)/math.sqrt(2*math.pi)
def d(k):
    a=(math.log(100/k)+.05)/.2
    return a,a-.2
def price(s,k,t,r,q,side):
    a=(math.log(s/k)+(r-q+.02)*t)/(.2*math.sqrt(t));b=a-.2*math.sqrt(t)
    return side*(s*math.exp(-q*t)*N(side*a)-k*math.exp(-r*t)*N(side*b))
lo,hi=d(90),d(110)
terminal={
 'terminal-gap-call':100*math.exp(-.02)*N(hi[0])-100*math.exp(-.05)*N(hi[1]),
 'terminal-gap-put':100*math.exp(-.05)*N(-lo[1])-100*math.exp(-.02)*N(-lo[0]),
 'terminal-asset-digital-put':100*math.exp(-.02)*N(-.25),
 'terminal-cash-range':math.exp(-.05)*(N(lo[1])-N(hi[1])),
 'terminal-asset-range':100*math.exp(-.02)*(N(lo[0])-N(hi[0])),
 'terminal-log-contract':.01*math.exp(-.05),'terminal-squared-log-contract':.0401*math.exp(-.05),
 'terminal-power-payoff':10000*math.exp(.05),
 'terminal-conditional-spot-above':100*math.exp(.03)*N(.25)/N(.05),
 'terminal-conditional-spot-below':100*math.exp(.03)*N(-.25)/N(-.05),
 'terminal-call-profit-probability':100*N(hi[1]),'terminal-put-profit-probability':100*N(-lo[1]),
 'terminal-lognormal-density':phi(.05)/20,'terminal-lognormal-median':100*math.exp(.01),
 'terminal-lognormal-mode':100*math.exp(-.03),
 'terminal-lognormal-standard-deviation':100*math.exp(.03)*math.sqrt(math.exp(.04)-1),
 'forward-start-call-value':100*math.exp(-.01)*price(1,1,.5,.05,.02,1),
 'forward-start-put-value':100*math.exp(-.01)*price(1,1,.5,.05,.02,-1),
 'quanto-fixed-conversion-forward':120*math.exp(-.036),
 'quanto-fixed-conversion-call':1.2*price(100,100,1,.05,.036,1),
}
e.update(terminal)
assert len(e)==150,len(e)
assert all(math.isfinite(v) for v in e.values())
Path(__file__).with_name('batch-six-fixtures.json').write_text(json.dumps(e,indent=2,sort_keys=True)+'\n',encoding='utf-8')
print(f'Generated {len(e)} independent default fixtures.')
