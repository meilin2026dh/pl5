# V4.1 candidate 004 — nonseparable order structure

INTERNAL/AI_AUTHORED. Fixed predicate: require five distinct digit values; retain if a four-position subsequence has order type 2413 or 3142. Independent oracle recursively tests direct/skew decomposition, rather than enumerating forbidden patterns. Classical permutation theory, not a mathematical originality claim. The 120 order types are exhaustively compared; each has C(10,5)=252 realizations. Full-domain oracle and symmetry checks use only static identities. The hypothesis is that this candidate refines signature atoms beyond the existing library. The result relative to the 15 local masks was actually executed; the 73-mask combined result requires the existing CI Python adapter. Zero minimum difference means no conditional expressivity; even positive difference is not evidence of history coverage improvement. No production promotion or selection.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "nonseparable distinct-digit order",
  "K": 7560,
  "perms": 120,
  "positivePerms": 30,
  "membershipChecks": 100000,
  "reverseChecks": 100000,
  "complementChecks": 100000,
  "referenceCount": 15,
  "atoms": 3618,
  "splitAtoms": 821,
  "minErrors": 7468,
  "matches": [],
  "conflicts": [
    "V410_001"
  ]
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Standalone Node and combined Windows/Ubuntu CI pending. Prior head ca732113c6e5238da63d009ce806b372af2eb82f discovery, application and replay workflows passed, bitmap audit was in progress when checked. Five-minute limit unchanged.

## Mission alignment
Original goal: interpretable growing filter-rule library and constraint composition. Earliest project document not recovered; repository README and latest explicit instruction checked. Increment: one new classical combinatorial predicate, independent oracle and full-library conditional audit integration. No cross-project originality claim; full historical parameter deduplication remains incomplete. Aligned. Keep all negative evidence, no admission before combined audit. Next single task: evaluate residual structure for a further candidate after inspecting this combined result, rather than repeat prior acceptance work.
