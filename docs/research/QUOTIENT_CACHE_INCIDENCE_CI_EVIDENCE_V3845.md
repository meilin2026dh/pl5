# V3.8.45 — combination optimization incidence-count CI evidence

Date: 2026-11-29. Classification: INTERNAL/AI_AUTHORED; frozen development configurations only.

## Executed evidence

- Tested commit: `abefdd6a438dd6699965da987874954284dc2cbb`.
- Experiment source blob: `21749c90418b446d44bf1788793afb7ee791818b`.
- Frozen configuration source blob: `c0492072047a10cc2e56a5fa61f45ea8bb322ba2`.
- Draft PR: https://github.com/meilin2026dh/pl5/pull/34
- Specialized CI: https://github.com/meilin2026dh/pl5/actions/runs/46217145193 (success).
- Ubuntu job: https://github.com/meilin2026dh/pl5/actions/runs/46217145193/job/141203713232 (success). Actual command marker 02:46:35.0333903 UTC; final assertion marker 02:46:35.0945702 UTC.
- Windows job: https://github.com/meilin2026dh/pl5/actions/runs/46217145193/job/141203713466 (success). Actual command marker 02:48:11.2503654 UTC; final assertion marker 02:48:11.3389071 UTC.
- Application CI: https://github.com/meilin2026dh/pl5/actions/runs/46217145204 (success; pnpm test and pnpm build steps successful).

Reproduce from the repository root:

```sh
node docs/research/experiments/quotient_cache_incidence_v3845.mjs
```

Both actual logs were read, rather than inferring execution from workflow status or printed command text. Each contains the execution marker, parsed JSON report and final assertion marker. The complete parsed JSON reports (including all 13 rows) compare exactly equal. The experiment asserts equality of the direct and grouped frequency maps key by key; the CI also checks the frozen totals and three negative controls.

## Observed operation counts

| Quantity | Total |
|---|---:|
| Configurations | 13 |
| Cache keys (sum across configurations) | 366 |
| Disjoint queries | 8190 |
| Signature groups | 209 |
| Direct pair visits | 12870 |
| Group pair visits | 3785 |
| Direct union calls | 8190 |
| Group union calls | 2481 |
| Group edge reads | 585 |
| Group degree updates | 1170 |
| Group degree probes | 7909 |

Union constructions reduced by 5709 (69.71%). This is an operation count, not a wall-time reduction. Each of endpoint, nested_unique and nested_reverse_cost retains 630 union calls and increases pair visits from 990 to 1035, with 1980 degree probes; all three negative controls remain in the denominator.

## Scope and next gate

This closes the cross-platform execution-evidence gap for V3.8.45 on the tested SHA only. It does not establish a runtime or memory advantage, a candidate-set compression improvement, or historical coverage improvement. No new timing trials or additional experimental commands were run. The next single-task gate is an a priori cost boundary for grouped versus direct counting, pricing group construction and incidence lookups rather than conflating operation counts. No production filtering rules, main, or historical records changed. This evidence-only archive commit is distinct from the tested SHA; its own CI is not asserted here.
