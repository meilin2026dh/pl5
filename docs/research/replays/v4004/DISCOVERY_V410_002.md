# V4.1 candidate 002 — additive collision on a distinct digit support

INTERNAL/AI_AUTHORED. Static research candidate, not production. Hypothesis: a non-Sidon distinct digit support (two different unordered pairs of distinct values have equal sum) adds expressivity beyond the twelve frozen rules and candidate 001. Equal-sum different pairs cannot share one value, so the independent oracle is a<b<c<d with a+d=b+c. Enumerate all supports of sizes 1–5; each size k has k! S(5,k) ordered words with precisely that support, namely 1,30,150,240,120. Full-domain enumeration checks the formula, one fixed permutation, and value reflection. Permutation invariance follows algebraically from using a set; the finite checks do not by themselves test all 120 permutations. For existing signature atoms the exact minimum Boolean disagreement is sum min(h,n-h). No historical records accessed, no portfolio selected, no historical coverage claim. Full historical inventory deduplication remains open. No claim of originality of the classical additive-combinatorics concept. Candidate 001 specialized CI 46404329165 reports both platforms successful; its application and replay checks successful, bitmap audit was in progress at initial query. No claim all prior checks passed until verified.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "rule": "distinct digit pair-sum collision",
  "K": 37440,
  "sets": [
    0,
    10,
    45,
    120,
    210,
    252
  ],
  "positiveSets": [
    0,
    0,
    0,
    0,
    50,
    212
  ],
  "bySize": [
    0,
    0,
    0,
    0,
    12000,
    25440
  ],
  "memberChecks": 100000,
  "permutationChecks": 100000,
  "reflectionChecks": 100000,
  "referenceRules": 13,
  "atoms": 1344,
  "splitAtoms": 858,
  "minBooleanApproximationErrors": 36883,
  "pairs": [
    {
      "name": "mod2_zero",
      "existingCount": 50000,
      "intersection": 18720,
      "symmetricDifference": 50000
    },
    {
      "name": "mod3_zero",
      "existingCount": 33334,
      "intersection": 12480,
      "symmetricDifference": 45814
    },
    {
      "name": "mod5_zero",
      "existingCount": 20000,
      "intersection": 7224,
      "symmetricDifference": 42992
    },
    {
      "name": "mod7_zero",
      "existingCount": 14286,
      "intersection": 5301,
      "symmetricDifference": 41124
    },
    {
      "name": "mod11_zero",
      "existingCount": 9091,
      "intersection": 3450,
      "symmetricDifference": 39631
    },
    {
      "name": "mod13_zero",
      "existingCount": 7693,
      "intersection": 2866,
      "symmetricDifference": 39401
    },
    {
      "name": "omega_ge3",
      "existingCount": 56540,
      "intersection": 21078,
      "symmetricDifference": 51824
    },
    {
      "name": "bigomega_ge3",
      "existingCount": 67028,
      "intersection": 25087,
      "symmetricDifference": 54294
    },
    {
      "name": "squarefree_one",
      "existingCount": 60794,
      "intersection": 22791,
      "symmetricDifference": 52652
    },
    {
      "name": "spectral_C1_gt_C2",
      "existingCount": 49330,
      "intersection": 18660,
      "symmetricDifference": 49450
    },
    {
      "name": "det_H_gt_0",
      "existingCount": 15053,
      "intersection": 5798,
      "symmetricDifference": 40897
    },
    {
      "name": "F3_squarefactor",
      "existingCount": 34488,
      "intersection": 12816,
      "symmetricDifference": 46296
    },
    {
      "name": "crossing_equality_partition",
      "existingCount": 4050,
      "intersection": 0,
      "symmetricDifference": 41490
    }
  ]
}
```

Reproduce: `node docs/research/replays/v4004/test_additive_collision_v4011.mjs`. Core JavaScript actually executed; standalone Node and dual-platform CI pending. Existing five-minute limit unchanged.
