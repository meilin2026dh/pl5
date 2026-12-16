# V4.1 candidate 009 — finite-field Hankel rank

INTERNAL/AI_AUTHORED. Fixed rule: place the five ordered values on the anti-diagonals of a symmetric 3x3 Hankel matrix over F7. Retain exactly rank two, using zero determinant and at least one nonzero 2x2 minor (the six distinct minors up to symmetry). Independent oracle enumerates the 57 projective directions in F7^3: a 3x3 matrix has rank two precisely when exactly one such direction lies in its kernel. Enumerate all 7^5 residue tuples and weight each by the product of decimal lift multiplicities (two for residues 0,1,2; one otherwise). Full-domain decimal membership, reversal, and residue-preserving relabeling checks agree. Classical finite-field linear algebra; no mathematical originality claim. Hypothesis: this is a structurally distinct interpretable matrix condition with contribution beyond fixed second differences and other library rules. Bounded replacement tests the entire family of Boolean functions of up to two masks. Only the 20-mask local core actually executed here; expanded 78-mask audit requires the existing CI adapter. No production admission or selection.

Previous head 1daf77a4c6ac9cf8375ead05b6b2b9488f038867: all four workflows succeeded. Discovery run 46487553099 jobs 142091085177/142091085658 agree: 008 under 77 references splits 462 atoms, minimum difference 515 (local 25387), bounded losses 28800/28800/28604. Expanded partition now 98912 atoms, residual ceiling 1088. Retain absolute weak-contribution evidence; near saturation alone does not establish engineering usefulness.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "rank-two 3x3 Hankel matrix over F7",
  "K": 14299,
  "residueChecks": 16807,
  "positiveResidues": 2352,
  "kernelDirections": 57,
  "memberChecks": 100000,
  "reverseChecks": 100000,
  "liftChecks": 100000,
  "referenceCount": 20,
  "atoms": 14266,
  "splitAtoms": 4248,
  "minErrors": 13256,
  "matches": [],
  "conflicts": [],
  "bounded": {
    "domain": 100000,
    "referenceCount": 20,
    "targetId": "V410_009",
    "K": 14299,
    "pairs": 190,
    "zero": {
      "loss": 14299,
      "table": 0
    },
    "one": {
      "ids": [
        "mod2_zero"
      ],
      "loss": 14299,
      "table": 0
    },
    "two": {
      "ids": [
        "mod2_zero",
        "mod3_zero"
      ],
      "loss": 14299,
      "table": 0
    }
  }
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing scientific dependencies. Integrated standalone run and new Windows/Ubuntu CI pending; five-minute limit unchanged. No historical records read or modified.

## Mission alignment
Original goal: a growing interpretable filter-rule library and constraint composition. Earliest project document not recovered; README, mathematical definitions, latest authorization and prior ledger checked. Increment: one finite-field matrix filter with independent full-domain evidence, weighted count, and bounded replacement. Classical mathematics, no cross-project result claim. Aligned. Preserve weak and negative results; no admission based on static partition growth alone. Next single task: use expanded audit of the new candidate to decide whether a distinct structural family is warranted, or if the marginal contribution is too weak, prioritize evaluating complementarity of existing nonredundant candidates under a fixed composition budget. Avoid repeating accepted foundational tests.
