# V3.8.49 — lower-order information boundary for Boolean filtering execution order

INTERNAL/AI_AUTHORED. One falsifiable engineering question: can all intersection counts through order m-2, plus the final intersection count, certify a globally minimum-cost execution order of m fixed Boolean filters? No, even with equal per-identity unit evaluation costs and a nonempty final intersection. This is a symbolic certificate, not a new filtering rule or candidate-set selection method.

For m>=3, take m abstract Boolean coordinates. In world j, retain the 2^(m-1) distinct signatures whose parity on all coordinates except j is opposite the parity of the all-one signature. Add the all-one signature once. Each signature represents one abstract identity; no digit mapping. For every subset S with |S|<=m-2, at least one parity coordinate remains free, so the count of identities passing S is 2^(m-1-|S|)+1 independently of j. The final intersection is the same single all-one signature. Among (m-1)-coordinate subsets, the one excluding j has intersection size 1; every other has size 2.

For a permutation pi, short-circuit evaluation with unit costs has cost C(pi)=sum over k=0..m-1 of the intersection count of its first k rules. Consequently C(pi)=2^m+m-2 if j is last, otherwise C(pi)=2^m+m-1. The first m-1 positions can be permuted freely. The optimum last rule is unique and differs between worlds, although all supplied lower-order counts and final count coincide. For m=4, this specifically refutes pairwise-count sufficiency: all four worlds have N=9, single counts 5, pair counts 3, final count 1, and cost 18 versus 19.

A deterministic ordering using only those indistinguishable summaries has worst-case additive regret 1. For a randomized summary-only ordering with probabilities p_j of placing j last, worst-case expected regret is max_j(1-p_j)>=1-1/m; uniform last-rule choice attains equality on this family. These are exact bounds on this family, not universal bounds for arbitrary cost models. Higher-order measurements or an explicit structural assumption are needed for exact certification; they may cost more than the small saving, so no new adaptive mechanism is proposed. Raw masks and conditional intersections distinguish worlds; this is not an impossibility for full-information algorithms.

Verification: enumerate every order for m=3,4,5 and compare a direct per-identity short-circuit oracle to a prefix-count oracle and the closed form. Check identical lower-order counts, common final signature, exact optimal counts, all deterministic regret rows and the full-uniform-support control where every order ties. Expected 714 ordered world/order checks. Local JS core passed; independent Node and cross-platform CI verified in the evidence appendix below. No timing trials, new runner, or timeout expansion; one small deterministic audit added to existing workflow in the same commit. No historical inputs, historical coverage result, production filtering rule or candidate-set compression improvement.

Replay: `node docs/research/experiments/order_information_boundary_v3849.mjs`

Parent d2a3fce6fa302272726e1a0005baf38a893d0682; previous archive CI 46258862273 and 46258862274 successful. PR #11/#13 draft with 5/5 and 10/10 associated workflows successful; Issue #12 open. Main unchanged. Preserve V3.8.48 negative cost result and prior CI timeout/execution-coverage lineage.

## Cross-platform execution evidence — 2026-11-29

Tested commit: `64df6c18f44835d5cd67ad2cf69f496ce09d1f98`. Specialized CI [46263678241](https://github.com/meilin2026dh/pl5/actions/runs/46263678241) and application CI [46263678258](https://github.com/meilin2026dh/pl5/actions/runs/46263678258) completed successfully. Directly inspected both specialized job logs ([Ubuntu 141348750541](https://github.com/meilin2026dh/pl5/actions/runs/46263678241/job/141348750541), [Windows 141348750774](https://github.com/meilin2026dh/pl5/actions/runs/46263678241/job/141348750774)); both actually executed the Node replay via the Python wrapper and emitted the success marker and identical complete parsed JSON reports. The historical step label ends at V3.8.47, but actual execution includes V3.8.49.

| m | Worlds | Order checks | Optimal cost | Other cost | Uniform control cost | Worst deterministic regret | Randomized minimax regret |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 3 | 18 | 9 | 10 | 14 | 1 | 2/3 |
| 4 | 4 | 96 | 18 | 19 | 30 | 1 | 3/4 |
| 5 | 5 | 600 | 35 | 36 | 62 | 1 | 4/5 |

714 exact checks accepted on both platforms; application test and build steps passed. This accepts only the bounded symbolic filtering-order certificate under unit evaluation costs. INTERNAL/AI_AUTHORED; retain uniform negative control and V3.8.48 negative cost result. No historical retrospective coverage or actual runtime improvement established. No additional solver trials, production rule edits, historical data edits, or workflow changes in this archive. Archive commit CI is not yet verified.

Branch audit: main `c0e38040ec5f389d6444e64b90e7adc42adfca62` unchanged; draft #11 head `b5687f5e848d1fab567fcd15d8b1eb51d9e3b651` has 5/5 associated successful workflows; draft #13 head `53425be6a80533c219f097e023209776b3330f24` has 10/10; #12 remains open; #34 remains draft. Prior archive `d2a3fce6fa302272726e1a0005baf38a893d0682` has 2/2 successful workflows. No merge.
