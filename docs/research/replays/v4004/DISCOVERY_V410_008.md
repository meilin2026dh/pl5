# V4.1 candidate 008 — unique cyclic two-edge matching

INTERNAL/AI_AUTHORED. Fixed rule: five position vertices on a cycle, with an edge retained if adjacent digit difference has gcd 1 with 10. Retain exactly when the graph has exactly one matching of size two. Independent enumeration of disjoint vertex masks, using Euclidean gcd, checks every member. A further independent transfer-matrix trace count enumerates the allowed edge patterns and counts closed digit sequences. Classical graph theory; no mathematical originality claim. Hypothesis: the local interaction topology has conditional structural contribution beyond existing rules without requiring a sparse polynomial condition. The 19-mask local core actually executed, including bounded replacement. Expanded result requires existing CI adapter; no production promotion or combination selection.

Previous head 28d748e8acaca2b7ddd41e765ddae66e5a4b05d2 all four workflows succeeded. Discovery run 46475680319, jobs 142049069725 and 142049070116, agree on 007: 29 split atoms and minimum difference 29 under 76 masks, compared with local 736; bounded zero/one/two loss 760/760/760. Preserve weak absolute contribution and constant-expression baseline; no promotion based on compression. Expanded reference after 007: 98450 atoms, residual 1550.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "unique two-edge matching in cyclic coprime-gap graph",
  "K": 28800,
  "patternChecks": 10,
  "memberChecks": 100000,
  "rotationChecks": 100000,
  "reflectionChecks": 100000,
  "reverseChecks": 100000,
  "referenceCount": 19,
  "atoms": 9779,
  "splitAtoms": 4487,
  "minErrors": 25387,
  "matches": [],
  "conflicts": [],
  "bounded": {
    "domain": 100000,
    "referenceCount": 19,
    "targetId": "V410_008",
    "K": 28800,
    "pairs": 171,
    "zero": {
      "loss": 28800,
      "table": 0
    },
    "one": {
      "ids": [
        "mod2_zero"
      ],
      "loss": 28800,
      "table": 0
    },
    "two": {
      "ids": [
        "V410_003",
        "V410_004"
      ],
      "loss": 28604,
      "table": 8
    }
  }
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing scientific dependencies. Standalone integrated run and Windows/Ubuntu CI pending; five-minute limit unchanged. No historical records read or modified.

## Mission alignment
Original goal: a growing interpretable filter-rule library and constraint composition. Earliest project document not recovered; README, mathematical definitions, latest authorization and previous ledger checked. Increment: one graph-matching filter with independent full-domain and transfer-count evidence plus existing bounded replacement checks. Classical theory, no cross-project result claim. Aligned. Keep weak and negative evidence; no admission on static contribution alone. Next single task: inspect the expanded result and explore one structurally distinct filter candidate, unless a concrete integration defect blocks the audit.
