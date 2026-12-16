# V4.1 candidate 007 — finite-field quadratic structure

INTERNAL/AI_AUTHORED. Fixed rule: the five ordered values have equal nonzero second finite differences modulo 11. Equivalently they are the evaluations at 0,1,2,3,4 of a polynomial of degree exactly two over F11, with no evaluation equal to 10. The nonzero quadratic coefficient follows from invertibility of 2. Independent oracle enumerates all 1210 coefficient triples and checks uniqueness (three distinct evaluation positions identify a quadratic). Reversal and digit reflection preserve nonzero curvature. Fixed modulus and rule, not fitted to individual residual identities. Classical finite-field interpolation, no originality claim.

Previous integration fix d98248a15105d7f300793057093e0e184adc47c4 all four workflows passed. Discovery 46465122596, jobs 142011596078 and 142011596559, agreed on actual 75-rule 006 bounded losses 45272/40597/40146, unrestricted loss 859. The gap demonstrates that near-saturated partitions and two-rule expressions have very different replacement capacity. For sparse candidate 007, report constant loss explicitly: lack of improvement over a constant cannot itself establish useful independent contribution. No automatic admission.

Local 18-mask core actually executed, including independent coefficient oracle and bounded replacement; 76-mask combined result and standalone Node execution await CI. No history records read or modified. No production promotion or combination selection. Existing five-minute limit unchanged.

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "nonlinear degree-two polynomial over F11",
  "K": 760,
  "coefficientChecks": 1210,
  "excluded": 450,
  "memberChecks": 100000,
  "reverseChecks": 100000,
  "reflectionChecks": 100000,
  "referenceCount": 18,
  "atoms": 9325,
  "splitAtoms": 454,
  "minErrors": 736,
  "matches": [],
  "conflicts": [
    "V410_001"
  ],
  "bounded": {
    "domain": 100000,
    "referenceCount": 18,
    "targetId": "V410_007",
    "K": 760,
    "pairs": 153,
    "zero": {
      "loss": 760,
      "table": 0
    },
    "one": {
      "ids": [
        "mod2_zero"
      ],
      "loss": 760,
      "table": 0
    },
    "two": {
      "ids": [
        "mod2_zero",
        "mod3_zero"
      ],
      "loss": 760,
      "table": 0
    }
  }
}
```

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing Python scientific dependencies.

## Mission alignment
Original goal: growing interpretable filter-rule library and constraint composition. README, mathematical definitions, latest authorization and prior ledger checked; earliest project document not recovered. Increment: one finite-field structural candidate with independent full-domain verification and existing bounded replacement test. No mathematical originality or cross-project claim. Aligned. Preserve all negative evidence and avoid admission based on compression or static novelty alone. Next single task: assess combined 007 evidence and, if warranted, evaluate one new interpretable structure; reject redundant candidates rather than expand auxiliary metrics.
