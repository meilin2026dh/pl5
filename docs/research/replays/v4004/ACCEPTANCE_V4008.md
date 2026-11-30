# V4.0.08 independent frozen filter-rule generator audit

INTERNAL/AI_AUTHORED. Hypothesis: independently derived mathematical membership predicates reproduce every frozen rule and signature. V4.0.07 shared the original rule generator. This audit uses trial division, unordered cyclic digit pairs, determinant permutations, and direct finite-field squared-divisor product enumeration. Every nonzero polynomial of degree at most four with a repeated irreducible factor has one of degree at most two. Enumerating all monic linear/quadratic divisors and nonzero quotient coefficients is complete; reducible squared divisors cannot create false positives. Zero polynomial is excluded as required by the frozen rule. No historical records read. The reference implementation is extracted without replay and pinned by Git blob hash.

Core execution result:

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "ruleCount": 12,
  "membershipChecks": 1200000,
  "signatureChecks": 100000,
  "polynomialClasses": 243,
  "polynomialProducts": 96,
  "repeatedPolynomialClasses": 78,
  "counts": [
    50000,
    33334,
    20000,
    14286,
    9091,
    7693,
    56540,
    67028,
    60794,
    49330,
    15053,
    34488
  ]
}
```

Reproduce: `node docs/research/replays/v4004/test_rule_generator_v4008.mjs`. The JavaScript audit core was executed; standalone Node and Windows/Ubuntu CI pending. This verifies equivalence to the frozen mathematical inventory, not a new rule, measured execution cost, or historical replay improvement. Existing negative results and data unchanged. Prior evidence head ef7b01a93411b1acea82c4b41ea1a5129cc41285: three CI workflows successful. Existing five-minute CI timeout unchanged.
