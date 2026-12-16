# V4.1 registry foundation — exact semantic identity

INTERNAL/AI_AUTHORED; static research only. No historical records accessed; no production promotion or portfolio selection. Hypothesis: a reusable, exact bitset registry can consolidate the two prior research candidates without silently admitting exact aliases or conflating complements with conflicts. Registration preserves every named entry and reports aliases, rather than deleting evidence. Masks use bit i for numeric identity i, little-endian within bytes, matching V3.7.40's mask fingerprint contract. Byte-aligned domain only. Full mask comparison, not hash equality, decides identity and complement. SHA256 is an interchange fingerprint emitted by the Node test; it is not itself a proof. Two importable candidate implementations (block chords and sorted four-value equality) are checked against prior candidate code. No independent mathematical originality claim.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "referenceRules": 12,
  "researchCandidates": 2,
  "rows": [
    {
      "id": "mod2_zero",
      "K": 50000,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "mod3_zero",
      "K": 33334,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "mod5_zero",
      "K": 20000,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "mod7_zero",
      "K": 14286,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "mod11_zero",
      "K": 9091,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "mod13_zero",
      "K": 7693,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "omega_ge3",
      "K": 56540,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "bigomega_ge3",
      "K": 67028,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "squarefree_one",
      "K": 60794,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "spectral_C1_gt_C2",
      "K": 49330,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "det_H_gt_0",
      "K": 15053,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "F3_squarefactor",
      "K": 34488,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "V410_001",
      "K": 4050,
      "degenerate": false,
      "matches": []
    },
    {
      "id": "V410_002",
      "K": 37440,
      "degenerate": false,
      "matches": []
    }
  ],
  "conflicts": [
    [
      "spectral_C1_gt_C2",
      "V410_001"
    ],
    [
      "V410_001",
      "V410_002"
    ]
  ],
  "memberChecks": 200000,
  "pairChecks": 91,
  "exhaustiveChecks": 65536,
  "rejectionChecks": 6
}
```

Reproduce: `node docs/research/replays/v4004/test_static_rule_registry_v4012.mjs`. Core JavaScript actually executed; Node fingerprint output and dual-platform CI pending. Candidate 001 and 002 prior heads each have 4/4 successful workflows, and the candidate 002 workflow executed both named steps on Ubuntu and Windows. The registry covers only 12 frozen masks and two research candidates; complete historical semantic deduplication remains open. V3.7.40 source census (97 Python modules at that snapshot) and its static mask matrix are the next relevant evidence source, not equivalent to an inventory of distinct masks. Prior matrix CI 45328103735 emitted an artifact; raw per-mask digests are not in the inspected console log, so no claim of comparing them here. Existing negative results remain unchanged.
