"""INTERNAL/AI_AUTHORED: compose frozen V3.8.44 and V3.8.47 model ledgers.
No solver rerun inside this audit, no timing or production changes.
Usage: python quotient_cache_policy_cost_v3848.py selective.json reuse.json
"""
import json
import sys
from fractions import Fraction


def audit(selective, reuse):
    assert selective['classification'] == reuse['classification'] == 'INTERNAL/AI_AUTHORED'
    assert selective['h'] == 0.5 and selective['b'] == 0
    assert len(selective['rows']) == len(reuse['rows']) == 13
    models = ('unit', 'degree_heavy', 'union_heavy')
    rows = []
    for s, r in zip(selective['rows'], reuse['rows']):
        assert s['profile'] == r['profile']
        B, F, S, Q, q, K, k = (s[x] for x in ('baseline', 'all', 'select', 'queries', 'selectedQueries', 'keys', 'selected'))
        assert Q == 630 and 0 <= q <= Q and 0 <= k <= K
        assert len(r['costs']) == len(models)
        costs = []
        for name, c in zip(models, r['costs']):
            assert name == c['model']
            # Actual model prepass cost, not its saving over direct prepass.
            A = c['direct'] - c['newMarginBeforeGuard']
            assert A > 0 and c['newMarginBeforeGuard'] == c['oldHybridMargin'] + c['saved']
            # Use doubled integer units: h=1/2, b=d=t=0, lambda=1.
            full2 = 2 * F + Q
            selective2 = 2 * S + q + 2 * A
            costs.append(dict(model=name, prepass=A, baseline2=2*B, full2=full2,
                              selective2=selective2, netVsBaseline2=2*B-selective2,
                              netVsFull2=full2-selective2))
        rows.append(dict(profile=s['profile'], B=B, F=F, S=S, Q=Q, q=q, K=K, k=k, costs=costs))
    sums = {key: sum(x[key] for x in rows) for key in ('B','F','S','Q','q','K','k')}
    assert tuple(sums.values()) == (16023,5014,10037,8190,5589,366,46)
    summaries = []
    for j, name in enumerate(models):
        c = [x['costs'][j] for x in rows]
        A = sum(x['prepass'] for x in c)
        raw = sums['B'] - sums['S']
        # At lambda=1, even h=b=d=t=0 cannot beat the baseline on the aggregate.
        assert A > raw
        budget = Fraction(2*raw-sums['q'], 2*A)
        summaries.append(dict(model=name, prepass=A,
                              netVsBaseline2=sum(x['netVsBaseline2'] for x in c),
                              netVsFull2=sum(x['netVsFull2'] for x in c),
                              positiveVsBaseline=sum(x['netVsBaseline2'] > 0 for x in c),
                              positiveVsFull=sum(x['netVsFull2'] > 0 for x in c),
                              lambdaCeiling=str(budget),
                              rawDeficit=A-raw))
    assert [(x['prepass'],x['netVsBaseline2'],x['netVsFull2'],x['positiveVsBaseline'],x['positiveVsFull']) for x in summaries] == [(9836,-13289,-27117,7,0),(12117,-17851,-31679,6,0),(17279,-28175,-42003,7,0)]
    return dict(classification='INTERNAL/AI_AUTHORED', sums=sums, rows=rows, summaries=summaries,
                limitations='Composed scalar ledgers, not an integrated solver or CPU timing. Shared work omitted; lambda=1 is an illustrative cross-ledger exchange rate. All profiles retained. No historical coverage claim.')


if __name__ == '__main__':
    with open(sys.argv[1], encoding='utf-8') as a, open(sys.argv[2], encoding='utf-8') as b:
        print(json.dumps(audit(json.load(a), json.load(b)), sort_keys=True))
