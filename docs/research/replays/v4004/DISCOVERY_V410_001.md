# V4.1 exploration 001 — crossing equality partition

INTERNAL/AI_AUTHORED; candidate only, not production. Fixed hypothesis: the crossing relation on the circular equality partition of five positions can split existing signature atoms and is invariant under cyclic rotation and reflection. For four positions in increasing order, the two distinct equality blocks alternate. A restricted growth string represents each equality partition uniquely; a partition with b blocks has (10)_b realizations. Enumerate all 52 partitions independently via block chords, then compare all 100000 identities. Existing atoms are equivalence classes of the 12 frozen rule outputs. Every Boolean function of these outputs is constant within each atom, so the minimum disagreement with any such function is the sum of min(h,n-h) over atoms. This is an exact static non-redundancy certificate, not statistical independence or a claim of mathematical novelty. Default-branch keyword searches were inconclusive; deduplication against other historical rule inventories remains open. No historical data accessed; no historical replay coverage claim. Candidate not promoted to production or selected into a portfolio.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "rule": "crossing equality partition",
  "partitions": 52,
  "crossingPartitions": 10,
  "K": 4050,
  "memberChecks": 100000,
  "rotationChecks": 100000,
  "reflectionChecks": 100000,
  "existingAtoms": 1079,
  "splitAtoms": 265,
  "splitMass": 48332,
  "minBooleanApproximationErrors": 3960,
  "pairs": [
    {
      "name": "mod2_zero",
      "existingCount": 50000,
      "intersection": 2025,
      "symmetricDifference": 50000
    },
    {
      "name": "mod3_zero",
      "existingCount": 33334,
      "intersection": 1320,
      "symmetricDifference": 34744
    },
    {
      "name": "mod5_zero",
      "existingCount": 20000,
      "intersection": 810,
      "symmetricDifference": 22430
    },
    {
      "name": "mod7_zero",
      "existingCount": 14286,
      "intersection": 612,
      "symmetricDifference": 17112
    },
    {
      "name": "mod11_zero",
      "existingCount": 9091,
      "intersection": 372,
      "symmetricDifference": 12397
    },
    {
      "name": "mod13_zero",
      "existingCount": 7693,
      "intersection": 318,
      "symmetricDifference": 11107
    },
    {
      "name": "omega_ge3",
      "existingCount": 56540,
      "intersection": 2271,
      "symmetricDifference": 56048
    },
    {
      "name": "bigomega_ge3",
      "existingCount": 67028,
      "intersection": 2703,
      "symmetricDifference": 65672
    },
    {
      "name": "squarefree_one",
      "existingCount": 60794,
      "intersection": 2467,
      "symmetricDifference": 59910
    },
    {
      "name": "spectral_C1_gt_C2",
      "existingCount": 49330,
      "intersection": 0,
      "symmetricDifference": 53380
    },
    {
      "name": "det_H_gt_0",
      "existingCount": 15053,
      "intersection": 480,
      "symmetricDifference": 18143
    },
    {
      "name": "F3_squarefactor",
      "existingCount": 34488,
      "intersection": 1140,
      "symmetricDifference": 36258
    }
  ]
}
```

Reproduce: `node docs/research/replays/v4004/test_crossing_partition_v4010.mjs`. JavaScript core executed successfully; standalone Node and Windows/Ubuntu CI pending. Prior head 5670cc7797cf633228dd8af26cb1538c37bc3d4e had three successful CI workflows. All earlier evidence and negative results unchanged.
