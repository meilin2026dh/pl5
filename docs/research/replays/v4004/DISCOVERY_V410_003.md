# V4.1 candidate 003 — cyclic winding

INTERNAL/AI_AUTHORED. Static research only. Treat the five digit positions as a closed walk on the ten-element circle. For each edge use the unique shortest signed step in [-4,4]; reject antipodal steps because no unique shortest step exists. The nonzero sum of these steps is a multiple of ten and measures nonzero winding. The indicator is invariant under cyclic position rotation, reversal and cyclic digit relabeling. Independent cut oracle: raw step differences sum to zero; each difference above +5 contributes -1 to the wrap count, and each below -5 contributes +1. The cut count is zero exactly when the lifted sum is zero. Count independently by convolution of the nine allowed increments for five steps, retaining nonzero sums divisible by ten, then multiply by ten for the initial vertex. The mathematical concept is classical; no mathematical originality claim.

The following reference-only JavaScript audit actually executed against the 12 frozen masks and two candidates:

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "nonzero cyclic winding on Z10",
  "domain": 100000,
  "referenceCount": 14,
  "K": 19540,
  "formula": 19540,
  "memberChecks": 100000,
  "rotationChecks": 100000,
  "reversalChecks": 100000,
  "relabelChecks": 100000,
  "atoms": 2202,
  "splitAtoms": 1416,
  "minBooleanApproximationErrors": 19374,
  "aliases": [],
  "complements": [],
  "conflicts": []
}
````

Combined inventory audit will additionally evaluate the 58 legacy static configurations in the existing CI bridge. Any Boolean expression of reference rule outputs is constant on each signature atom; the exact minimum discrepancy is sum min(n0,n1). A zero discrepancy against the combined inventory would refute independent Boolean expressivity; an alias or complement is a separate rejection condition. No production promotion or portfolio selection. No historical records read or modified. No historical coverage claim. Full inventory of historical parameters and dynamic rules remains open.

Prior bridge SHA d258615b1295a74cd572952e35f3d48611f53549: all four workflows successful. Specialized run 46413574163, Ubuntu job 141830448759 and Windows job 141830449274 executed the reconciliation step: 72 named masks, 70 distinct exact masks, one constant, two alias pairs, no complement pairs, no cross-inventory disjoint pairs, no cross-inventory aliases for candidates 001/002. This is a static adapter subset, not every historical parameter. New combined winding result and cross-platform CI pending. Existing five-minute budget unchanged.

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing Python scientific dependencies.
