# V4.1 fixed three-rule complementarity census

INTERNAL/AI_AUTHORED. Prior 009 CI 46497953814 succeeded on both platforms, identical 199 split atoms / 214 minimum member differences with 78 references; bounded two-rule difference 14241 versus 14299 constant. After adding 009 only 889 further signature splits are possible. All four previous workflows successful. This round turns to actual constraint composition rather than adding another near-saturated signature.

Fixed scope: the 12 frozen local masks and eight discovery candidates 001–006, 008–009. Omit weak 007 (prior ledger); no production promotion implied. Every unordered triple of distinct positive masks is considered once, all AND, fixed three-rule complexity. Report aggregate counts by number of discovery rules (0–3); no candidate identity lists, no selected combinations, no historical input. Group sizes differ, so fractions rather than raw counts are comparable; not an equal search-evaluation-budget comparison. Multiplicative reference is a static arithmetic reference, not a history claim. Track zero intersections separately from nonempty compression, pairwise vs genuinely three-way conflicts, leave-one-out marginal exclusions, and exact Shapley allocation of excluded domain members (stored in sixths). Shapley credits overlap, so they are not leave-one-out contributions. All 20 singles, 190 pairs, and 1140 triples independently verified by packed intersections and signature superset transform; exhaustive 4096 four-element cases checked by elementwise counting and six order permutations. No timing claim. Local JavaScript core actually executed; standalone Node/Windows/Ubuntu integrated verification pending, existing five-minute limit unchanged.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "ruleCount": 20,
  "discoveryCount": 8,
  "singleChecks": 20,
  "pairChecks": 190,
  "tripleChecks": 1140,
  "groups": [
    {
      "discoveryRules": 0,
      "triples": 220,
      "zero": 0,
      "pairConflict": 0,
      "genuineTripleConflict": 0,
      "nonemptyAtMost100": 1,
      "nonemptyAllRulesStrictlyContribute": 210,
      "nonemptyAtMost100AllRulesStrictlyContribute": 1,
      "belowProductReference": 61,
      "equalProductReference": 0,
      "aboveProductReference": 159,
      "totalRetained": 1012930,
      "totalMarginalExclusion": 5234380,
      "discoveryShapleySixths": 0,
      "referenceShapleySixths": 125922420
    },
    {
      "discoveryRules": 1,
      "triples": 528,
      "zero": 12,
      "pairConflict": 11,
      "genuineTripleConflict": 1,
      "nonemptyAtMost100": 18,
      "nonemptyAllRulesStrictlyContribute": 508,
      "nonemptyAtMost100AllRulesStrictlyContribute": 18,
      "belowProductReference": 223,
      "equalProductReference": 3,
      "aboveProductReference": 302,
      "totalRetained": 1448561,
      "totalMarginalExclusion": 10292282,
      "discoveryShapleySixths": 121672765,
      "referenceShapleySixths": 186435869
    },
    {
      "discoveryRules": 2,
      "triples": 336,
      "zero": 40,
      "pairConflict": 40,
      "genuineTripleConflict": 0,
      "nonemptyAtMost100": 18,
      "nonemptyAllRulesStrictlyContribute": 295,
      "nonemptyAtMost100AllRulesStrictlyContribute": 18,
      "belowProductReference": 165,
      "equalProductReference": 0,
      "aboveProductReference": 171,
      "totalRetained": 612564,
      "totalMarginalExclusion": 5035869,
      "discoveryShapleySixths": 142263869,
      "referenceShapleySixths": 55660747
    },
    {
      "discoveryRules": 3,
      "triples": 56,
      "zero": 16,
      "pairConflict": 15,
      "genuineTripleConflict": 1,
      "nonemptyAtMost100": 1,
      "nonemptyAllRulesStrictlyContribute": 40,
      "nonemptyAtMost100AllRulesStrictlyContribute": 1,
      "belowProductReference": 26,
      "equalProductReference": 0,
      "aboveProductReference": 30,
      "totalRetained": 74640,
      "totalMarginalExclusion": 661224,
      "discoveryShapleySixths": 33152160,
      "referenceShapleySixths": 0
    }
  ]
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Previous head 3922dd219cf170c22243e165eb32192728636b38. No historical data access/modification. This is not the entire legacy rule library and does not establish historical backtest coverage, actual execution cost or production readiness.

## 初心符合性审查
原始目标：可解释、不断增长的过滤算法库及组合优化。核查 README、数学过滤定义、上一轮台账及最新授权；最早立项原件未取得。本轮实质增量：固定三规则预算的互补、冲突及边际排除审计，直接研究已发现规则的组合贡献。采用经典集合计数与 Shapley 定义，不主张数学原创性或跨项目成果。偏离判断：符合。纠偏：不继续追逐签名饱和；不以空集或更小候选集本身证明质量；保留全部负结果。下一轮唯一任务：在此固定范围内检验规则组合的执行顺序和代价（若本轮集成有具体缺陷则仅修复该缺陷）。
