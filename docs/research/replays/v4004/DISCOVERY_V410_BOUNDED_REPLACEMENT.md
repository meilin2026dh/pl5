# V4.1 bounded Boolean replacement certificate

INTERNAL/AI_AUTHORED. Original engineering goal is the growing interpretable filter-rule library, not maximizing signature count. Candidate 006 expanded CI 46442422270 succeeded on both platforms (jobs 141930748427 and 141930748941); identical results: 75 reference masks, 97740 atoms, 681 split atoms, unrestricted minimum difference 859, no conflicts or exact aliases. Adding 006 yields 98421 atoms; the unrestricted metric is constrained by this near-saturated partition. It is not a sufficient admission criterion.

Single task: measure exact minimum symmetric difference over all Boolean expressions using at most two distinct existing rule outputs. For a pair, split the domain into its four joint cells; let n_i be the cell cardinality and p_i the target-retained cardinality. For any truth table the error is the sum of p_i when its output is 0 and n_i-p_i otherwise. Therefore the minimum is sum_i min(p_i,n_i-p_i), attained by the majority truth table. Enumerating all unordered pairs gives the exact optimum for this bounded class, which includes constants, literals, negations, AND, OR and XOR. Table bits encode cells (a,b) = (0,0),(1,0),(0,1),(1,1); ties output 0, tied pairs choose first input order. The zero/one/two-input optima are nested and bounded below by the unrestricted signature optimum. The bitset implementation uses two intersections per pair; time O(m² ceil(N/32)), storage O(m ceil(N/32)). No threshold or production admission inferred. Local actual results:

```json
{
  "cases": 4096,
  "local": {
    "domain": 100000,
    "referenceCount": 17,
    "targetId": "V410_006",
    "K": 45272,
    "pairs": 136,
    "zero": {
      "loss": 45272,
      "table": 0
    },
    "one": {
      "ids": [
        "det_H_gt_0"
      ],
      "loss": 40597,
      "table": 2
    },
    "two": {
      "ids": [
        "mod2_zero",
        "det_H_gt_0"
      ],
      "loss": 40597,
      "table": 12
    }
  }
}
```

4096 small-domain exhaustive comparisons against all 16 tables and tail-padding test actually executed in JavaScript. The full 75-mask audit will check 2775 pairs in existing dual-platform CI, and assert the unrestricted lower bound. This is a bounded expressivity criterion, not a cost-optimal replacement (operator costs not modeled), not a historical coverage claim. No historical records read. Existing five-minute CI limit unchanged. Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Previous head be7f25d58311055a473f5f4ad22db7f9abbffdf6 all four workflows succeeded; new CI pending.

## Mission alignment
Original goal: interpretable growing filter-rule library and constraint composition. Earliest project document not recovered; README, mathematical filter definitions, prior ledger and latest explicit instruction checked. Increment: exact two-input conditional redundancy certificate, avoiding saturation bias and quantifying practical short-expression replacement. Classical finite partition optimization, no mathematical originality or cross-project claim. Aligned. Do not promote candidates solely on either unrestricted or bounded structural difference. Next single task: use this gate for a new mathematical filter candidate, keeping negative evidence and avoiding further auxiliary metric expansion without new rule discovery.
