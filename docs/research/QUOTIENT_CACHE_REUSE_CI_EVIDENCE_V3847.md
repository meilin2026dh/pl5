# V3.8.47 — combination optimization metadata reuse CI evidence

Date: 2026-11-29 UTC. Classification: INTERNAL/AI_AUTHORED; 13 frozen development configurations.

## Executed evidence

- Tested SHA: `31ac048d0565a2d71a4221573b262a1465ace48d`.
- Experiment blob: `f2a08934711b3274b0aa4a2c5e2513cc23bfab63`.
- Workflow blob: `79b0db8a44da5358d7d43579a0de6ac881e7d081`.
- Draft PR: https://github.com/meilin2026dh/pl5/pull/34
- Specialized CI: https://github.com/meilin2026dh/pl5/actions/runs/46243962569 (success).
- Windows: https://github.com/meilin2026dh/pl5/actions/runs/46243962569/job/141286797138 (success); execution marker 08:48:51.6699275 UTC, final assertion marker 08:48:51.7903009 UTC.
- Ubuntu: https://github.com/meilin2026dh/pl5/actions/runs/46243962569/job/141286797291 (success); execution marker 08:46:40.4196300 UTC, final assertion marker 08:46:40.4784398 UTC.
- Application CI: https://github.com/meilin2026dh/pl5/actions/runs/46243962552 (success; pnpm test and pnpm build successful).

Reproduce at repository root:

```sh
node docs/research/experiments/quotient_cache_reuse_v3847.mjs
```

Both actual logs contain the command marker, an 8708-character JSON report after removing timestamps and line endings, and the final Python assertion marker: "V3.8.47 metadata reuse audit: 39 model cases, 7 early vetoes, 5 remaining fallback cases; guard overhead retained". The complete reports compare exactly equal, including all 39 cost records and the negative control. The following aggregates were independently recomputed from the executed reports.

| Fixed model | Group route /13 | Early veto | Remaining fallback | Saved before guard | Previous margin | New margin before guard |
|---|---:|---:|---:|---:|---:|---:|
| unit | 10 | 2 | 1 | 384 | 10840 | 11224 |
| degree_heavy | 7 | 3 | 3 | 552 | 8391 | 8943 |
| union_heavy | 10 | 2 | 1 | 384 | 27967 | 28351 |

Early veto profiles: endpoint and nested_reverse_cost in all three models; fixed_1 in degree_heavy only. All five remaining fallback cases and all guard overhead are retained. For guard cost t per profile, incremental margins are 384-13t, 552-13t, 384-13t. Strict positive incremental margin requires t < 384/13, 552/13, 384/13 respectively. These are model units, not wall-clock thresholds.

Negative control: identical retained metadata but different full query frequency maps: {"[]":630} versus {"[0]":28,"[]":602}. Retained incidence cannot replace full incidence. The veto preserves the prior certificate's decisions; it is not a certificate of actual optimal route or runtime.

## Scope and failure lineage

The source SHA `65599710d94158b45ec257605b9a959703bdd0d4` had green specialized CI (46239103480) but both job step lists ended at V3.8.46. The tested workflow repair closes that execution-coverage gap. New experiment and its explicit CI invocation and assertions should be reviewed in the same commit; a green workflow status alone is insufficient.

Main remains `c0e38040ec5f389d6444e64b90e7adc42adfca62`. Draft PR #11 head `b5687f5e848d1fab567fcd15d8b1eb51d9e3b651` has five successful workflow runs; draft PR #13 head `53425be6a80533c219f097e023209776b3330f24` has ten successful runs. Issue #12 remains open. Draft PR #34 remains open and draft.

No new experimental invocation or timing trial was added. No production filtering rule, main or historical record was changed. No candidate-set compression, historical coverage or overall runtime improvement is established. Archive commit CI is separate from tested SHA evidence.

Next single-task gate: assess whether the guard's actual incremental overhead and the remaining fallback cost can be accounted for in an integrated combination optimization path, using existing frozen controls and unchanged CI budget. Stop adding auxiliary certificates if they do not reduce total charged cost.
