# V3.8.46 — combination optimization structural cost CI evidence

Date: 2026-11-29 (UTC). Classification: INTERNAL/AI_AUTHORED; 13 frozen development configurations.

## Execution evidence

- Tested commit: `689f86566550f5841e648f184f33f62d55fee2ed`.
- Experiment source blob: `e9d525a9825c5b7f5dc4dace3814a92c76374018`.
- Workflow blob: `753285dce0291b8f7e7091aa04e39c280cd6db01`.
- Frozen incidence and configuration source blobs: `21749c90418b446d44bf1788793afb7ee791818b`, `c0492072047a10cc2e56a5fa61f45ea8bb322ba2`.
- Draft PR: https://github.com/meilin2026dh/pl5/pull/34
- Specialized CI: https://github.com/meilin2026dh/pl5/actions/runs/46230008553 (success).
- Ubuntu: https://github.com/meilin2026dh/pl5/actions/runs/46230008553/job/141243484375 (success). Actual command marker 05:41:50.9268597 UTC; final assertion marker 05:41:50.9968987 UTC.
- Windows: https://github.com/meilin2026dh/pl5/actions/runs/46230008553/job/141243484654 (success). Actual command marker 05:41:24.6310628 UTC; final assertion marker 05:41:24.7052201 UTC.
- Application CI: https://github.com/meilin2026dh/pl5/actions/runs/46230008543 (success; pnpm test and pnpm build steps successful).

Reproduce from the repository root:

```sh
node docs/research/experiments/quotient_cache_dispatch_v3846.mjs
```

Both actual job logs were retrieved. Each contains the execution marker, a parsed JSON report, and the final Python assertion marker: "V3.8.46 structural cost audit: 13 profiles, 39 model cases; fallback overhead retained". The complete parsed reports compare exactly equal, including every profile and every cost model. The workflow checks frozen structural counts and independently recomputes all cost records and summaries.

## Results

| Fixed model | Selected / 13 | Positive actual model margin / 13 | Hybrid model margin | Minimum certified margin among selected | Fallback overhead |
|---|---:|---:|---:|---:|---:|
| unit | 10 | 10 | 10840 | 406 | 576 |
| degree_heavy | 7 | 7 | 8391 | 917 | 1078 |
| union_heavy | 10 | 10 | 27967 | 1633 | 576 |

All three singleton-signature controls (endpoint, nested_unique, nested_reverse_cost) select direct enumeration under every model and incur 192 units of preflight loss each. Under degree_heavy the three fixed_0/1/2 profiles additionally fall back with losses 167, 168, 167. All twelve fallback model cases remain in the aggregate. No fallback is a zero-cost operation in this audit.

## Scope and provenance

This closes the V3.8.46 execution-coverage gap on the tested SHA only. The prior source commit `559ea8f66818dd000dd498a2a1e8ed4a30111c40` had green specialized CI (46226328131) before the workflow coverage repair; green status alone was not execution evidence for this experiment. The current actual logs resolve that gap. Main remains `c0e38040ec5f389d6444e64b90e7adc42adfca62`; draft PR #11 head `b5687f5e848d1fab567fcd15d8b1eb51d9e3b651` has 5 successful workflow runs, draft PR #13 head `53425be6a80533c219f097e023209776b3330f24` has 10 successful workflow runs. Issue #12 remains open.

All cost coefficients are illustrative and fixed, not measured wall-clock costs. The group metadata is constructed separately from the previous oracle; no integrated dispatcher or metadata reuse has been demonstrated. No general runtime advantage, candidate-set compression improvement or historical coverage improvement is established. No new experimental invocation or timing trial was added in this evidence audit. No production filtering rules, main or historical records were changed. The archive commit is distinct from the tested commit and its own CI is not asserted here.

Next single-task gate: determine which group metadata is already materialized by the direct route and which incremental preflight charges can actually be removed, with the same frozen controls and without increasing the experiment budget.
