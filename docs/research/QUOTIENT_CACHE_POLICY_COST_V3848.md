# V3.8.48 — combination optimization whole-policy cost gate

Classification: INTERNAL/AI_AUTHORED. Same 13 frozen development configurations. Source parent: 9534a0b69e64c4e8d78f868900d5fcec9b6fb87b.

The incremental improvement of a mandatory prepass is not evidence that the prepass itself is worthwhile. Compose the V3.8.44 evaluation ledger and V3.8.47 prepass ledger. Let B,F,S be full cost-evaluation counts for no cache, full cache and selective cache, Q,q their full and selected query counts, K,k their key counts. A = direct prepass cost minus V3.8.47 hybrid margin before guard. A includes fallback and is not merely the difference relative to direct prepass.

Normalize one cost evaluation to one unit; lambda scales the prepass model units into that unit. Let h,b be modeled incremental cache overhead per query and key, d incremental selective dispatch overhead per disjoint query, t guard overhead per configuration (in normalized units). For the 13-profile aggregate:

- no cache: B
- full cache: F + h Q + b K
- selective cache: S + h q + b k + lambda A + d Q + 13 t

These omit shared work and use illustrative scalar weights; distinct visit/build/lookup operations have not been calibrated. They are not actual runtime measurements or integrated solver implementation.

For lambda=1, h=0.5, b=d=t=0 (optimistic zero omitted overhead), B=16023, F+hQ=9109, S+hq=12831.5 before prepass. The three fixed prepass models give:

| Model | A | Selective minus baseline | Selective minus full | Positive selective vs baseline /13 | Positive selective vs full /13 |
|---|---:|---:|---:|---:|---:|
| unit | 9836 | 6644.5 | 13558.5 | 7 | 0 |
| degree_heavy | 12117 | 8925.5 | 15839.5 | 6 | 0 |
| union_heavy | 17279 | 14087.5 | 21001.5 | 7 | 0 |

At lambda=1 even h=b=d=t=0 cannot give positive aggregate selective gain against no cache: A exceeds B-S=5986. The positive gain condition is lambda A + hq + bk + dQ + 13t < B-S. At h=0.5 and b=d=t=0, strict positive gain requires lambda below 6383/19672, 6383/24234 or 6383/34558 respectively. Against full cache, even lambda=0 gives a 3722.5 aggregate deficit at those cache overhead assumptions. Higher b or h could alter the comparison; no universal dominance claim beyond the stated model.

Decision: stop extending the frequency-prepass auxiliary mechanism without independently justified cross-ledger costs; keep the simpler full/no-cache paths as research comparators, not a production selection. Retain all 39 cases, including positive comparisons against no cache. No new solver invocation inside this audit and no extra timing trials. CI consumes the two already executed reports in the same workflow step, unchanged timeout. Local JS core execution and Python arithmetic on reconstructed rows are development checks, not independent Node or cross-platform acceptance.

Reproduce at repository root:
```sh
node docs/research/experiments/quotient_cache_selective_v3844.mjs > selective.json
node docs/research/experiments/quotient_cache_reuse_v3847.mjs > reuse.json
python docs/research/experiments/quotient_cache_policy_cost_v3848.py selective.json reuse.json
```

Previous archive workflow runs 46248746257 and 46248746266 completed successfully. New CI must verify the explicit V3.8.48 output marker on both platforms. No main, production filter, historical data, candidate-set compression or historical coverage changes.

## Cross-platform execution evidence (2026-11-29)

Tested head: `b7095cc293bd6e62e54c92ebe706ac23a2a45df7`; checked-out merge: `8690247` into `5b2e2da400ff063ea5000eec81bbb59ba0a9ee68`.

- [Specialized CI](https://github.com/meilin2026dh/pl5/actions/runs/46253628390): [Ubuntu](https://github.com/meilin2026dh/pl5/actions/runs/46253628390/job/141317227252) and [Windows](https://github.com/meilin2026dh/pl5/actions/runs/46253628390/job/141317227486) completed successfully. Both actual job logs contain the Python runpy audit command and its executed output marker, not merely a successful workflow status. The 7,635-character complete V3.8.48 JSON reports match exactly after removing log timestamp prefixes and line endings.
- [Application checks](https://github.com/meilin2026dh/pl5/actions/runs/46253628398) completed successfully, including test and build steps.
- Independent arithmetic aggregation of the logged JSON: 13 profiles, 39 model cases. Doubled baseline/full totals 32046/18218 in each model; doubled selective totals 45335/49897/60221; positive selective-versus-baseline counts 7/6/7 and positive selective-versus-full counts 0/0/0. All negative cases retained.

Reproduction commands above remain unchanged. No additional solver calls or timing trials were requested. The acceptance is of the conditional scalar cost ledger only (lambda=1, h=0.5, b=d=t=0); not an integrated solver, actual wall-clock improvement, or historical coverage result. Stop adding frequency-prepass mechanisms under this evidence; retain simpler comparison paths. INTERNAL/AI_AUTHORED. No main, production filter or historical data changes. This documentation-only archive commit has not itself been checked by CI.
