# V4.1 candidate 006 — strict quadrilateral with one interior point

INTERNAL/AI_AUTHORED. Fixed geometric rule: plot the five position/value points in the plane; the convex hull must have four extreme vertices and the remaining point must be strictly inside. Independent oracle checks strictly positive and negative vertical differences from all secants spanning each interior position. A point is strictly inside precisely when both signs occur: the upper and lower convex envelopes are extrema of such secants at its abscissa. Exactly one such point and no collinear triple among the other four imply a strict quadrilateral. Monotone chain and secant enumeration agree on the full domain; reversal and reflection preserve the property. Classical convex geometry, no originality claim.

Prior 005 discovery CI 46441658814 succeeded on both platforms; jobs 141928030161 and 141928030666 reported identical combined005 evidence: 390 split atoms, minimum difference 467, down from 15503 locally. The 75-mask expanded reference has 97740 atoms, leaving at most 2260 additional atoms. The absolute gain and residual-normalized gain should both be considered, and neither proves coverage or production value. This candidate was chosen as a fixed interpretable structural hypothesis, not fitted to individual residual identities. The 17-mask local core actually executed. The expanded result and standalone Node run await CI. Existing five-minute limit unchanged. No records read; no production promotion or combination selection.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "strict quadrilateral with one interior point",
  "K": 45272,
  "memberChecks": 100000,
  "reverseChecks": 100000,
  "reflectionChecks": 100000,
  "referenceCount": 17,
  "atoms": 6072,
  "residual": 93928,
  "unresolvedAtoms": 4166,
  "unresolvedMass": 98094,
  "splitAtoms": 3253,
  "minErrors": 37381,
  "matches": [],
  "conflicts": []
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing Python scientific dependencies. Prior head ab0080296ed78dece1d1e83f9994cc98b1dc37df: discovery, application and replay CI successful; bitmap CI was in progress when checked.

## Mission alignment
Original goal: a growing interpretable filter-rule library and constraint composition. Earliest project document not recovered; README, mathematical filter definitions, latest instruction and prior ledger checked. Increment: new geometric predicate with independent full-domain verification and explicit residual-atom accounting. No mathematical originality or cross-project result claim. Aligned. If expanded evidence shows negligible or zero contribution, preserve it and do not promote on structural metrics alone. Next single task: inspect expanded evidence and evaluate one bounded rule-library contribution criterion that does not reward near-saturated partitions indiscriminately.
