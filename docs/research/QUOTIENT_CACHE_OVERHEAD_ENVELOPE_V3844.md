# V3.8.44 companion audit: whole-policy cache overhead envelope

Classification: INTERNAL/AI_AUTHORED. Date: 2026-11-29 (UTC+08).
Source commit: `f51df4eeece0b5fde0afb7c37af694cdd91cb900`.
Source blobs: frozen profile solver c0492072047a10cc2e56a5fa61f45ea8bb322ba2;
top-three audit d23548d83fe9102527e47f38fa4dadfd14beea1b;
selective cache bfce9a0c147de5f3997d7111bb54edc0b7f58df0.

## One question

Can the selective cache certificate remain positive after charging the entire
extra prepass and dispatch, rather than only the selected queries?
Keep the V3.8.44 policy frozen at q>2M, including for all sensitivity calculations.
Do not choose a policy from observed evaluation counts.

## Accounting theorem

Use full cost-evaluation units. Let h,b,s,d be nonnegative incremental
costs per cached query, per cache build, per prepass pair, and per disjoint
dispatch, respectively. Charge the prepass for every pair (including triangle
pairs), and dispatch for every disjoint query (including unselected keys).
The baseline has none of these incremental charges. The all-cache comparator
has no extra prepass or selective dispatch. This is an explicit additive
model, not a measured time model. If the coefficients are bounds rather than
exact costs, only the corresponding conservative baseline comparison is a
guarantee. Any additional incremental work must also be bounded before use.

For each selected key, uncached evaluations >= q and cached evaluations <= M.
Thus the aggregate evaluation saving is >= L=sum_selected(q-M), while
unchanged keys cancel. The whole-policy net lower bound is
L-h*Q_selected-b*K_selected-s*P-d*Q_all.
This remains true for arbitrary nonnegative charges in the specified model,
with the selected keys held fixed.

On all 13 frozen profiles, the source ledger yields:
- 25,740 ordered combinations, identical full cost vectors;
- 8,190 disjoint queries, 5,589 selected queries, 366 total keys, 46 selected keys;
- 12,870 prepass pairs; sum of selected M=429; L=5,160;
- baseline/full/selective evaluation counts (disjoint only): 16,023 / 5,014 / 10,037;
- exact modeled selective saving: 5,986-5,589h-46b-12,870s-8,190d;
- conservative selective saving: 5,160-5,589h-46b-12,870s-8,190d;
- exact modeled full-cache saving: 11,009-8,190h-366b;
- selective minus full net saving: -5,023+2,601h+320b-12,870s-8,190d.

At h=0.5,b=0, the global positive-net certificate requires
12,870s+8,190d < 2,365.5. With d=0, s must be strictly below
0.1837995338; with s=0, d must be strictly below 0.2888278388.
Observed ledger model thresholds are 0.2479797980 and 0.3896825397,
respectively, not a priori guarantees. The selective policy loses to
full caching even with zero extra prepass/dispatch at these h,b values.

## Profile-level negative results retained

The following are the conservative/observed net at h=0.5,b=s=d=0;
each profile has 990 prepass pairs and 630 disjoint queries.

| Profile | selected keys | lower net | observed model net |
|---|---:|---:|---:|
| uniform | 1 | 311 | 312 |
| skew | 1 | 311 | 312 |
| zero | 1 | 311 | 312 |
| endpoint | 0 | 0 | 0 |
| mixed | 4 | 240.5 | 631.5 |
| setup_only | 1 | 310 | 312 |
| triangle_first | 1 | 311 | 312 |
| fixed_0 | 1 | 28 | 175 |
| fixed_1 | 4 | 17.5 | 118.5 |
| fixed_2 | 3 | 39.5 | 191.5 |
| nested_unique | 28 | 175 | 203 |
| nested_reverse_cost | 0 | 0 | 0 |
| forbidden_three | 1 | 311 | 312 |

Two profiles select no keys and strictly lose against no-cache if either
extra scan or dispatch charge is positive. A global certificate cannot be
represented as a per-profile guarantee. Even among active profiles, fixed_1
has a conservative s-only ceiling of 17.5/990 = 0.01767677... .
Do not add a profile-selection heuristic based on these observed results.

## Reproduction and scope

From the pinned source checkout:
```sh
node docs/research/experiments/quotient_cache_selective_v3844.mjs > selective.json
```
Then check the envelope using Python standard library (no added dependency):
```python
import json,itertools
r=json.load(open("selective.json",encoding="utf-8"))
tests=0
for x in r["rows"]+[r["totals"]]:
    Q=x["queries"]; q=x["selectedQueries"]
    K=x["keys"]; k=x["selected"]; P=x["prepassPairs"]
    L=(x["guaranteedNet2"]+q)/2
    assert L.is_integer()
    for h,b,s,d in itertools.product([0,.5,1,2],[0,1,12],[0,.125,.25],[0,.125,.25]):
        B=x["baseline"]
        F=x["all"]+h*Q+b*K
        S=x["select"]+h*q+b*k+s*P+d*Q
        lower=L-h*q-b*k-s*P-d*Q
        actual=B-x["select"]-h*q-b*k-s*P-d*Q
        delta=x["all"]-x["select"]+(Q-q)*h+(K-k)*b-s*P-d*Q
        assert lower<=actual and actual==B-S and delta==F-S
        tests+=1
assert tests==1512
```

During this audit, the unchanged source run function was executed directly in
JavaScript using the three fetched, blob-identified source texts; all existing
assertions in the run function passed and the totals matched the committed
standalone assertion. The equivalent 1,512 dyadic-grid accounting assertions
were executed in JavaScript and passed. Independent Node CLI and Python
snippet not executed here. This is a sensitivity ledger, not an independent
workload or evidence of measured wall-time improvement.

CI scope checked directly: source commit workflow run 46192969126 succeeded
on Windows and Ubuntu, but its last experiment step was V3.8.42–V3.8.43.
Application checks run 46192969164 succeeded. Neither establishes execution
of V3.8.44 itself; standalone cross-platform acceptance remains unverified.
No workflow changes, reruns, new cumulative CI steps, production filtering
changes, or historical data access. No candidate compression or historical
coverage improvement is inferred. Next research decision: quantify incremental
overhead before developing tighter or more elaborate dispatch policies.
