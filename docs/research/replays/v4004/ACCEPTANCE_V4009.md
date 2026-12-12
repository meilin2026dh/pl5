# V4.0.09 exact weighted filter-plan stability

INTERNAL/AI_AUTHORED. Fixed 12 positive rules, maximum nonempty cardinality <=100 first, then weighted scalar checks. Each rule has a constant per-identity weight in [1-e,1+e], independently bounded, 0<=e<1. No historical records accessed. For each competitor, d is its vector of checked identities minus the reference vector. Its smallest possible weighted gap is sum(d)-e*sum(abs(d)), attained at a sign corner. Enumerate every ordering of every exact-cap subset (including redundant tails); the minimum gap/L1 ratio gives the sharp radius. All costs and fraction comparisons are integer exact within JS safe integer bounds for this fixed inventory. At equality uniqueness is lost; above it the explicit witness improves. Weighted Bellman DP independently checks the corner below, at, and above the boundary. This model excludes cache, setup, vectorization, and input-dependent costs. No measured cost or historical coverage claim.

Core result:

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "ruleCount": 12,
  "goal": 100,
  "exactCapMasks": [
    56,
    793,
    857,
    921,
    985,
    1576,
    1704
  ],
  "competitorOrders": 6749,
  "baseline": [
    5,
    4,
    3
  ],
  "baselineCounts": [
    0,
    0,
    0,
    700,
    7693,
    100000,
    0,
    0,
    0,
    0,
    0,
    0
  ],
  "radiusNumerator": 233,
  "radiusDenominator": 30536,
  "boundaryCompetitors": 1,
  "witness": {
    "mask": 56,
    "order": [
      4,
      5,
      3
    ],
    "d": [
      0,
      0,
      0,
      0,
      92307,
      -90909,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  },
  "lower": {
    "min": 6641284827,
    "orig": 6641284827
  },
  "boundary": {
    "min": 3331396179,
    "orig": 3331396179
  },
  "upper": {
    "min": 3704807011,
    "orig": 9459971379
  },
  "cornerChecks": 1000
}
```

Reproduce: `node docs/research/replays/v4004/test_weighted_stability_v4009.mjs`. JavaScript core executed; standalone Node and dual-platform CI pending. Existing five-minute CI limit unchanged; no historical data or rule changes. Prior evidence head cbe71bb76ab95ef282d76655836717ae9ff91abe had three successful CI workflows.
