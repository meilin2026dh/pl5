# V4.1 candidate 010 — finite-field quartic factorization

INTERNAL/AI_AUTHORED. Fixed predicate: five ordered coefficients modulo 5 give a degree-four polynomial whose monic normalization factors as two distinct monic irreducible quadratics. The implemented coefficient matching uses the nonsquare-discriminant criterion. The independent oracle rejects field roots and checks that the polynomial divides x^25−x by repeated modular multiplication. The latter polynomial is squarefree and consists of all monic irreducibles of degrees one and two over F5; hence both predicates are equivalent. There are (25−5)/2=10 monic irreducible quadratics, C(10,2)=45 unordered distinct pairs, four leading scalars and 32 decimal lifts, giving an independent count of 5760. Reversal is polynomial reciprocity; scaling and residue relabeling preserve factor type. No parameter fitted to individual residual identities.

Hypothesis: factorization structure adds information not expressed by the reference rules, and cannot be replaced cheaply by a two-rule Boolean expression. Full-domain and 21-rule local core actually executed. The 79-mask expanded result and standalone Node execution await CI. If expanded difference is zero or bounded replacement exact, retain negative evidence and reject on that criterion; positive differences alone do not establish production value. Previous order audit head 5e919e1917600fd3868cf4e6e2ca5d0344d0e2ec all four CI workflows succeeded. Five-minute CI limit unchanged. No historical records read; no production promotion or combination selection.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "quartic splits into two distinct irreducible quadratics over F5",
  "K": 5760,
  "residueChecks": 3125,
  "positiveResidues": 180,
  "memberChecks": 100000,
  "reverseChecks": 100000,
  "liftChecks": 100000,
  "scaleChecks": 100000,
  "referenceCount": 21,
  "atoms": 18514,
  "splitAtoms": 2289,
  "minErrors": 5305,
  "matches": [],
  "conflicts": [
    "mod5_zero"
  ],
  "bounded": {
    "domain": 100000,
    "referenceCount": 21,
    "targetId": "V410_010",
    "K": 5760,
    "pairs": 210,
    "zero": {
      "loss": 5760,
      "table": 0
    },
    "one": {
      "ids": [
        "mod2_zero"
      ],
      "loss": 5760,
      "table": 0
    },
    "two": {
      "ids": [
        "mod2_zero",
        "mod3_zero"
      ],
      "loss": 5760,
      "table": 0
    }
  }
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing scientific dependencies.

## Mission alignment
Original goal: an interpretable, growing filter-rule library and constraint composition. Earliest project document not recovered; README, mathematical definitions, latest instruction and previous ledger checked. Increment: a finite-field polynomial factor-type predicate and independently verified coefficient-domain structure, integrated with existing semantic and bounded replacement criteria. Classical finite-field algebra, no mathematical originality or cross-project claim. Aligned. Corrective measure: preserve weak contributions and do not substitute static compression for historical replay coverage. Next single task: inspect expanded result and evaluate whether one candidate warrants a reusable rule asset rather than continued accumulation.
