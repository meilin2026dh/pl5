# V3.8.44 — selective cache overhead certificate: cross-platform evidence

Classification: INTERNAL/AI_AUTHORED. Evidence collected 2026-11-28 UTC. Scope: static combination optimization, frozen development profiles; no historical-window evaluation.

## Executed revision and lineage

- Tested revision: `8eb60277abdcb874e20105f45feace4414812760` (workflow coverage repair).
- Experiment revision: `f51df4eeece0b5fde0afb7c37af694cdd91cb900`.
- Whole-policy derivation: `06ba3d6cc93534d18f335e7fc4c0e14c89311efd`, docs/research/QUOTIENT_CACHE_OVERHEAD_ENVELOPE_V3844.md.
- Earlier workflow success at the preceding revisions was insufficient: V3.8.44 had not been executed. Earlier Windows cumulative timeout lineage is retained in PR #34 (run 46176866555). Neither a success badge alone nor an earlier revision certifies execution.
- PR #11 and #13 remain draft/open, at b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 and 53425be6a80533c219f097e023209776b3330f24 respectively. Issue #12 remains open. Main base SHA reported by PR #11: c0e38040ec5f389d6444e64b90e7adc42adfca62.

## Actual logs

Specialized workflow [46202496311](https://github.com/meilin2026dh/pl5/actions/runs/46202496311) and [application checks 46202496245](https://github.com/meilin2026dh/pl5/actions/runs/46202496245) both completed successfully for the tested revision.

| Platform | Job | Actual Node command marker (UTC) | Actual Python assertion output (UTC) |
|---|---|---|---|
| Windows | [141157636516](https://github.com/meilin2026dh/pl5/actions/runs/46202496311/job/141157636516) | 2026-11-28 23:41:44.2508709 | 23:41:44.7013276 — V3.8.44 overhead envelope assertions: 1512 |
| Ubuntu | [141157636740](https://github.com/meilin2026dh/pl5/actions/runs/46202496311/job/141157636740) | 2026-11-28 23:41:00.5876414 | 23:41:00.9440646 — V3.8.44 overhead envelope assertions: 1512 |

Both decoded logs contain the actual execution marker for docs/research/experiments/quotient_cache_selective_v3844.mjs, matching totals and matching per-profile selected counts, selective costs and doubled net bounds. Both jobs completed successfully. The following values are extracted from the executed JSON, not echoed workflow source.

| Quantity | Windows | Ubuntu |
|---|---:|---:|
| Ordered pairs | 25740 | 25740 |
| Keys | 366 | 366 |
| Selected keys | 46 | 46 |
| Queries | 8190 | 8190 |
| Selected queries | 5589 | 5589 |
| Selected lookups | 5856 | 5856 |
| Prepass pairs | 12870 | 12870 |
| Baseline complete evaluations | 16023 | 16023 |
| All-cache evaluations | 5014 | 5014 |
| Selective evaluations | 10037 | 10037 |
| Guaranteed net x2 | 4731 | 4731 |
| Actual model net x2 | 6383 | 6383 |
| Overhead assertions | 1512 | 1512 |

## Retained negative results and interpretation

At the frozen dispatch h=0.5, b=0, before prepass and dispatch overhead, the guaranteed net is 2365.5 and actual model net is 3191.5. Full-cache model net is 6914; selective dispatch is not superior on that model setting. Two profiles (endpoint and nested_reverse_cost) select no keys and therefore incur net loss for positive extra prepass or dispatch costs. The lower envelope for the frozen selection is 5160 - 5589h - 46b - 12870s - 8190d. Its positive value is sufficient, not necessary, for positive overall model net. Costs are hypothetical normalized units, not calibrated wall-time measurements. No general runtime or memory advantage, historical coverage result, or new filter rule is established. No additional timing trials or CI budget expansion.

## Reproduction

`node docs/research/experiments/quotient_cache_selective_v3844.mjs`

The workflow .github/workflows/pl5-v3766-bitmap-performance.yml invokes the command and validates 13 profiles plus the aggregate, across 4 x 3 x 3 x 3 hypothetical cost settings, yielding 1512 overhead assertions. This record archives only the tested revision; the archival commit itself is not certified by these runs. No main, production filter rule, or historical data changes.
