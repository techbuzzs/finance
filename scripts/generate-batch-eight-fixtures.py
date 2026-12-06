"""Independent fixed examples: combinatorial PMFs, explicit cash-flow ledgers,
and hand-specified business cases. Does not import application code.
"""
import json
import math
from pathlib import Path
out={}
def save(prefix,values): out.update({prefix+k:v for k,v in values.items()})
for kind in ['binomial','poisson','geometric','negative-binomial','hypergeometric']:
    ps=[]
    for k in range(601):
        if kind=='binomial': value=math.comb(20,k)*.1**k*.9**(20-k) if k<=20 else 0
        elif kind=='poisson': value=math.exp(-3+k*math.log(3)-math.lgamma(k+1))
        elif kind=='geometric': value=.4*.6**k
        elif kind=='negative-binomial': value=math.comb(k+2,k)*.4**3*.6**k
        else: value=math.comb(10,k)*math.comb(40,10-k)/math.comb(50,10) if 0<=k<=10 else 0
        ps.append(value)
    assert abs(sum(ps)-1)<1e-12
    q=next(k for k in range(len(ps)) if sum(ps[:k+1])>=.95)
    save('count-'+kind+'-',{'exact':100*ps[3],'cumulative':100*sum(ps[:4]),'quantile':q,
        'excess':sum(max(k-3,0)*p for k,p in enumerate(ps)),
        'capped':sum(min(k,3)*p for k,p in enumerate(ps)),
        'conditional':sum(k*p for k,p in enumerate(ps) if k>3)/sum(ps[4:])})

for kind in ['equal-principal','level-payment','escalating-coupon','indexed-principal']:
    flows=[]
    # Independently derive payment by discounting ten unit annuity payments.
    payment=1000/sum(1/1.03**k for k in range(1,11))
    balance=1000
    for k in range(1,11):
        t=k/2
        if kind=='equal-principal': principal=100;interest=(1100-100*k)*.03
        elif kind=='level-payment':
            interest=balance*.03;principal=payment-interest;balance-=principal
        elif kind=='escalating-coupon': interest=30*1.02**((k-1)/2);principal=1000 if k==10 else 0
        else: interest=30*1.02**t;principal=1000*1.02**t if k==10 else 0
        flows.append((t,principal,interest))
    def price(y): return sum((p+i)/(1+y/200)**(2*t) for t,p,i in flows)
    pv=price(5)
    duration=sum(t*(p+i)/1.025**(2*t) for t,p,i in flows)/pv
    # Secant iteration is independent from production bisection.
    a,b=0.,10.
    for _ in range(30):
        fa,fb=price(a)-1020,price(b)-1020
        if abs(fb)<1e-10: break
        a,b=b,b-fb*(b-a)/(fb-fa)
    save('schedule-'+kind+'-',{'price':pv,'macaulay':duration,'modified':duration/1.025,
        'convexity':sum(t*(t+.5)*(p+i)/1.025**(2*t) for t,p,i in flows)/pv/1.025**2,
        'dv01':price(5.01)-pv,'wal':sum(t*p for t,p,i in flows)/sum(p for t,p,i in flows),
        'interest':sum(i for t,p,i in flows),'cash':sum(p+i for t,p,i in flows),'yield':b,
        'reinvestment':sum((p+i)*1.02**(10-2*t) for t,p,i in flows)})
save('attribution-',{
 'brinson-allocation':.6,'brinson-selection':1.5,'brinson-interaction':.1,'brinson-combined-selection':1.6,
 'brinson-active':2.2,'brinson-geometric':2.2/1.07,
 'currency-total':15.5,'currency-local':4,'currency-fx':2,'currency-cross':.2,
 'modified-dietz':100*5000/105000,'linked-two-period':.82,'fee-link-drag':1.155*.0199*100,
 'net-flow-adjusted-gain':10000,'rebalance-fresh-cash':10000/.7,'rebalance-withdrawal':10000/.7,
 'weight-after-return':100*.66/1.06,'three-sector-turnover':20,'rebalance-tax-drag':1,'cash-flow-weight':106250,
})
reserve=100000/1.05+80000/1.05**2+50000/1.05**3
save('insurance-',{
 'quota-ceded-loss':40000,'quota-net-premium':140000,'quota-net-result':38000,
 'surplus-ceded-share':60,'surplus-ceded-loss':300000,
 'excess-layer-recovery':250000,'excess-retained-loss':250000,'aggregate-stop-loss':300000,
 'aggregate-deductible-layer':250000,'reinstatement-premium':12500,
 'reinsurance-rate-on-line':5,'reinsurance-payback':20,'reinsurance-burn-cost':11,
 'profit-commission':12000,'sliding-commission':20,
 'chain-ladder-ultimate':900000,'chain-ladder-unpaid':500000,'case-outstanding':200000,
 'reported-ibnr':300000,'bf-unreported':650000/3,'bf-ultimate':600000+650000/3,
 'expected-loss-unpaid':250000,'development-completion':100/1.5,'volume-link-ratio':430000/300000,
 'reserve-discount':reserve,'reserve-duration':(100000/1.05+160000/1.05**2+150000/1.05**3)/reserve,
 'credibility-weight':100*math.sqrt(.4),'credibility-premium':112,
 'compound-poisson-variance':50000000,'compound-poisson-cv':100/math.sqrt(2),
})
save('budget-',{
 'material-price':500,'material-usage':500,'labor-rate':1000,'labor-efficiency':1000,
 'variable-overhead-spending':2000,'variable-overhead-efficiency':1000,
 'fixed-overhead-spending':5000,'fixed-overhead-volume':5000,'sales-price':1000,
 'sales-volume-contribution':800,'flexible-budget-cost':170000,'flex-budget-variance':10000,
 'production-units':10500,'material-purchase-units':21000,'direct-labor-budget':100000,
 'cash-collections':180000,'cash-purchases-paid':86000,'capacity-utilization':80,
 'bottleneck-throughput':30,'constrained-profit':45000,'special-order':4000,'make-or-buy':-5000,
 'shutdown-benefit':15000,'process-further':20000,'scrap-yield':10000,'quality-cost':35000,
 'warranty-accrual':15000,'learning-time':100*16*.8**4,'learning-incremental':100*(16*.8**4-8*.8**3),
 'high-low-variable-cost':10,
})
assert len(out)==150
assert all(math.isfinite(v) for v in out.values())
Path(__file__).with_name('batch-eight-fixtures.json').write_text(json.dumps(out,indent=2)+'\n',encoding='utf-8')
print('Generated 150 independent eighth-batch default fixtures.')
