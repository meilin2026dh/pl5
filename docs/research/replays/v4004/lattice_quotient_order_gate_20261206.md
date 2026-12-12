# V4.1 integer lattice quotient order — frozen structural gate audit
2026-12-06 · INTERNAL/AI_AUTHORED · PL5-R1/R2

## Mission and sole task
The approved 2026-12-05 baseline remains explainable filtering rules, semantic deduplication, candidate-set compression and combination optimization with reproducible evidence. The earliest complete original wording remains unavailable; no claim of recovery. Sole task: adjudicate the already frozen nine positive integer lattice order classes against the 95 reference configurations, not design another rule or change any threshold. Inputs are source commit 9dd8f35c26b084cdb61b1c647979473e41566868 and its Actions results. Pre-existing 87 default and 95 research configurations remain unchanged.

## Evidence and decision
Source: https://github.com/meilin2026dh/pl5/commit/9dd8f35c26b084cdb61b1c647979473e41566868
Workflow: https://github.com/meilin2026dh/pl5/actions/runs/47634636581
Jobs: https://github.com/meilin2026dh/pl5/actions/runs/47634636581/job/146034823054 (Ubuntu), https://github.com/meilin2026dh/pl5/actions/runs/47634636581/job/146034823284 (Windows).
Both jobs succeeded. Parsed result objects identical, including all ten SHA-256 mask fingerprints. Source commit has eight successful PR workflows and one successful push workflow. Reproduction command: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`.

| Order | K | Split atoms | Global minimum Boolean error | Positive conditional references | Passing preliminary pairs |
|---:|---:|---:|---:|---:|---:|
| 1 | 550 | 4 | 4 | 69 | 3 |
| 2 | 486 | 2 | 2 | 66 | 0 |
| 3 | 524 | 4 | 5 | 66 | 1 |
| 4 | 460 | 1 | 1 | 61 | 1 |
| 5 | 430 | 1 | 1 | 65 | 1 |
| 6 | 470 | 4 | 4 | 73 | 4 |
| 7 | 452 | 5 | 5 | 64 | 1 |
| 8 | 492 | 3 | 3 | 70 | 3 |
| 9 | 550 | 1 | 1 | 63 | 1 |

All nine positive classes have nonzero global minimum Boolean error. Of 855 candidate/reference pairs, 597 have positive conditional minimum error; 258 have zero. Of the positive pairs, 582 fail at least one of the remaining preliminary conditions. 15 pass: positive conditional minimum error, nonempty intersection of at most 100, and both strict marginal differences. Intersections range 41–100. Order zero is the control, not a candidate. No registration: these are preliminary structural gates only.

Independent audit of the two parsed logs: census conservation, scope, residual partition, class errors, pair count, intersection bounds, strict marginal differences, target count conservation, conditional error bounds checked. The frozen source also compares residual and full-domain census implementations. The source prose incorrectly says 200000 swap checks; the executed assertions and both logs show 20000 (two per matrix). Use the latter. No new local execution of the full repository; the non-passing pair details are not individually emitted in the log, so only aggregate negative counts are claimed here. No historical coverage evidence or claim of mathematical originality. No threshold tuning.

## Recovered scope and overlap
Current main as PR11 base c0e38040ec5f389d6444e64b90e7adc42adfca62; PR11 head b5687f5e848d1fab567fcd15d8b1eb51d9e3b651; PR13 head 53425be6a80533c219f097e023209776b3330f24; both open drafts. Issue12 open. PR34 open draft at the frozen source before this audit. Cross-discussion lookup and shared index dated 2026-12-05 yielded no verifiable matching implementation; not exhaustive, some sources unavailable. Preserve negative results and prior ledger.

## 初心符合性审查 / STATE
符合. R1/R2 partial: all nine classes independently contribute global structure and eight have qualifying pairs; this is a structural screening increment, not completed entry acceptance. R3/R4 unmeasured, R5 unchanged. V3 internal audit and two implementations from the frozen test, N1 inherited near-neighbor inventory check (not an originality claim), E3 cross-platform static execution only. No external review. Delivery: new audit ledger, no registry changes, no main changes, no merge, new ledger CI unverified at commit creation. No new historical coverage evidence. Next sole task: audit the lowest qualifying positive order (1) against the remaining pre-existing entry gates, retaining all failures, without changing the registry unless every required gate passes. Selection follows the frozen source rule, not performance ranking.

## Complete deterministic result from both jobs
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "task": "integer lattice quotient order filtering family",
  "matrixChecks": 10000,
  "memberChecks": 100000,
  "swapChecks": 20000,
  "census": [
    95586,
    550,
    486,
    524,
    460,
    430,
    470,
    452,
    492,
    550
  ],
  "maskSha256": [
    "a15f1c8f091681817faa3fa2032fdc5f40629e3593e5193db3778d12e43be82f",
    "949aae477c9d6be96bd270a353e052f88d9c3ec3211e37dff9701ca642930ca8",
    "3bf4eaea22ec9360211a8e126787d845dd87eb9759ccf9d23dafc6dde3b74cb1",
    "878900cc5ef68d624c04a32423ea107dd92fce5f12e7ef8f40579db88e8eb6e0",
    "86c3f8252f98d32098840b1e98c686c5034ba2042c627c7cd6ff8d6311153199",
    "d6f0f500cdb552f3c6c2db0d5098b75eb0cfaa4480fc594a0b747cc16983e6e2",
    "f78a532d3764f0ec2b959c5d5b2d223ba83db2c14e7de9a5444879c93925a3ad",
    "6bbffb3667e11f18aebb6f52ae4d6a45e2cbbedbe76814af96b4aa04f4c5f4e2",
    "7301c776d6b91bc9f94ace63d5eb7a649dcc4e9bbc1cb9faa9f737bc90400c4b",
    "0bb88cf2ce9e895447dded18c7a195633ad0ff7305a43468bbb49b58c7f2e81d"
  ],
  "referenceCount": 95,
  "atoms": 99495,
  "residualAtoms": 422,
  "residualMembers": 927,
  "splits": [
    24,
    4,
    2,
    4,
    1,
    1,
    4,
    5,
    3,
    1
  ],
  "errors": [
    25,
    4,
    2,
    5,
    1,
    1,
    4,
    5,
    3,
    1
  ],
  "full": {
    "family": [
      {
        "residue": 0,
        "K": 95586,
        "globalMinErrors": 25,
        "positiveReferences": 78,
        "qualifying": [],
        "candidate": false
      },
      {
        "residue": 1,
        "K": 550,
        "globalMinErrors": 4,
        "positiveReferences": 69,
        "qualifying": [
          {
            "id": "V410_003",
            "both": 94,
            "onlyTarget": 456,
            "onlyReference": 19446,
            "minErrors": 2
          },
          {
            "id": "V410_005",
            "both": 84,
            "onlyTarget": 466,
            "onlyReference": 17196,
            "minErrors": 1
          },
          {
            "id": "V410_008",
            "both": 83,
            "onlyTarget": 467,
            "onlyReference": 28717,
            "minErrors": 2
          }
        ],
        "candidate": true
      },
      {
        "residue": 2,
        "K": 486,
        "globalMinErrors": 2,
        "positiveReferences": 66,
        "qualifying": [],
        "candidate": true
      },
      {
        "residue": 3,
        "K": 524,
        "globalMinErrors": 5,
        "positiveReferences": 66,
        "qualifying": [
          {
            "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
            "both": 100,
            "onlyTarget": 424,
            "onlyReference": 9900,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 4,
        "K": 460,
        "globalMinErrors": 1,
        "positiveReferences": 61,
        "qualifying": [
          {
            "id": "reference:F3_squarefactor",
            "both": 97,
            "onlyTarget": 363,
            "onlyReference": 34391,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 5,
        "K": 430,
        "globalMinErrors": 1,
        "positiveReferences": 65,
        "qualifying": [
          {
            "id": "V410_005",
            "both": 60,
            "onlyTarget": 370,
            "onlyReference": 17220,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 6,
        "K": 470,
        "globalMinErrors": 4,
        "positiveReferences": 73,
        "qualifying": [
          {
            "id": "reference:mod7_zero",
            "both": 66,
            "onlyTarget": 404,
            "onlyReference": 14220,
            "minErrors": 1
          },
          {
            "id": "V410_003",
            "both": 76,
            "onlyTarget": 394,
            "onlyReference": 19464,
            "minErrors": 1
          },
          {
            "id": "V410_005",
            "both": 56,
            "onlyTarget": 414,
            "onlyReference": 17224,
            "minErrors": 2
          },
          {
            "id": "V410_009",
            "both": 60,
            "onlyTarget": 410,
            "onlyReference": 14239,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 7,
        "K": 452,
        "globalMinErrors": 5,
        "positiveReferences": 64,
        "qualifying": [
          {
            "id": "reference:F3_squarefactor",
            "both": 91,
            "onlyTarget": 361,
            "onlyReference": 34397,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 8,
        "K": 492,
        "globalMinErrors": 3,
        "positiveReferences": 70,
        "qualifying": [
          {
            "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
            "both": 41,
            "onlyTarget": 451,
            "onlyReference": 9959,
            "minErrors": 1
          },
          {
            "id": "V410_002",
            "both": 92,
            "onlyTarget": 400,
            "onlyReference": 37348,
            "minErrors": 1
          },
          {
            "id": "V410_003",
            "both": 98,
            "onlyTarget": 394,
            "onlyReference": 19442,
            "minErrors": 1
          }
        ],
        "candidate": true
      },
      {
        "residue": 9,
        "K": 550,
        "globalMinErrors": 1,
        "positiveReferences": 63,
        "qualifying": [
          {
            "id": "reference:det_H_gt_0",
            "both": 65,
            "onlyTarget": 485,
            "onlyReference": 14988,
            "minErrors": 1
          }
        ],
        "candidate": true
      }
    ],
    "candidatePairs": 15
  },
  "decision": "research-only; frozen gate and cross-platform evidence pending; no registration"
}
```
