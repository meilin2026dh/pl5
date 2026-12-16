# F11 frozen combination gate — negative acceptance ledger

Date: 2026-12-07. INTERNAL/AI_AUTHORED. PL5-R1/R2/R5.

## Single task and acceptance
Reconcile frozen gate results for the existing 97-rule inventory. The gate requires 0 < intersection <= 100, both strict marginal differences, and positive conditional Boolean difference. Retain every negative outcome. No parameter adjustments. Source commit 304d7ef5b59427e72603e367f2b0cddd24923449, 9/9 workflows successful (8 PR, 1 push), static run https://github.com/meilin2026dh/pl5/actions/runs/47698919221; Windows job 146238213619 and Ubuntu job 146238213938. The two parsed JSON reports match field-for-field, including all 291 rows. Prior semantic fingerprints unchanged.

[
  {
    "L": 2,
    "K": 8238,
    "globalMinErrors": 71,
    "positiveReferences": 83,
    "capacityStrict": 12,
    "qualified": 0
  },
  {
    "L": 3,
    "K": 90922,
    "globalMinErrors": 75,
    "positiveReferences": 83,
    "capacityStrict": 3,
    "qualified": 0
  },
  {
    "L": 4,
    "K": 764,
    "globalMinErrors": 4,
    "positiveReferences": 69,
    "capacityStrict": 15,
    "qualified": 0
  }
]

The positive conditional difference and capacity/strict marginal requirements do not overlap for any of the 291 pairs. Labels 0,1,5 already had zero independent structural contribution. Close this family without registration; preserve 97 research configurations and 87 default configurations. This is a negative result under the fixed pair gate only, not a theorem about arbitrary higher-order combinations. Reproduction: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Full integrated run verified via CI logs, not locally repeated in this round.

## Mission and delivery audit
初心符合性审查：符合。The original authorized goal is a growing explainable filtering library and reproducible candidate-set compression; R1/R2 remain partial, R3/R4 unmeasured, R5 unchanged. This round closes a falsifiable candidate, avoids redundant expansion, and preserves negative evidence. No mathematical originality claim (classical recurrence synthesis); V3 cross-platform structural gate, N1 inherited inventory comparison, E1 static development. No historical input, historical retrospective coverage, or compute-cost advantage established. Reuse the prior cross-discussion audit and mission baseline from the source commit (earliest complete source wording unverified, cross-area comparison not exhaustive). Main c0e38040 unchanged; the two baseline branches match draft PR11 b5687f5e and draft PR13 53425be6; Issue12 open; PR34 isolated draft. Prior failure records untouched. The independent negative ledger is an audit asset, not a new filter. Next sole task: return to discovery of a genuinely different mathematical filtering operator, with full-domain independent implementation and residual partition comparison against 97 configurations before any combination gate.

## Exact dual-platform ledger
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "task": "F11 frozen combination gate, exact pair ledger",
  "source": "a16cae7957932dabaf667daea7e4dfd7de6a7b27",
  "referenceCount": 97,
  "defaultCount": 87,
  "atoms": 99500,
  "residualAtoms": 418,
  "residualMembers": 918,
  "cap": 100,
  "excludedLabels": [
    0,
    1,
    5
  ],
  "pairChecks": 291,
  "family": [
    {
      "L": 2,
      "K": 8238,
      "globalMinErrors": 71,
      "positiveReferences": 83,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 4134,
          "onlyTarget": 4104,
          "onlyReference": 45866,
          "minErrors": 40,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 2725,
          "onlyTarget": 5513,
          "onlyReference": 30609,
          "minErrors": 17,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 1660,
          "onlyTarget": 6578,
          "onlyReference": 18340,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 1154,
          "onlyTarget": 7084,
          "onlyReference": 13132,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 891,
          "onlyTarget": 7347,
          "onlyReference": 8200,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 623,
          "onlyTarget": 7615,
          "onlyReference": 7070,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 4730,
          "onlyTarget": 3508,
          "onlyReference": 51810,
          "minErrors": 30,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 5567,
          "onlyTarget": 2671,
          "onlyReference": 61461,
          "minErrors": 36,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 4984,
          "onlyTarget": 3254,
          "onlyReference": 55810,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 3980,
          "onlyTarget": 4258,
          "onlyReference": 45350,
          "minErrors": 30,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 1139,
          "onlyTarget": 7099,
          "onlyReference": 13914,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 2763,
          "onlyTarget": 5475,
          "onlyReference": 31725,
          "minErrors": 23,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 8054,
          "onlyTarget": 184,
          "onlyReference": 89808,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 8041,
          "onlyTarget": 197,
          "onlyReference": 89705,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 7867,
          "onlyTarget": 371,
          "onlyReference": 86903,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 8005,
          "onlyTarget": 233,
          "onlyReference": 89741,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 6604,
          "onlyTarget": 1634,
          "onlyReference": 73396,
          "minErrors": 67,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 6670,
          "onlyTarget": 1568,
          "onlyReference": 73330,
          "minErrors": 66,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 6601,
          "onlyTarget": 1637,
          "onlyReference": 73399,
          "minErrors": 61,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 6590,
          "onlyTarget": 1648,
          "onlyReference": 73410,
          "minErrors": 63,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 6582,
          "onlyTarget": 1656,
          "onlyReference": 73418,
          "minErrors": 62,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 6607,
          "onlyTarget": 1631,
          "onlyReference": 73393,
          "minErrors": 65,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 6943,
          "onlyTarget": 1295,
          "onlyReference": 77057,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 6638,
          "onlyTarget": 1600,
          "onlyReference": 73362,
          "minErrors": 68,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 7696,
          "onlyTarget": 542,
          "onlyReference": 86054,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 7265,
          "onlyTarget": 973,
          "onlyReference": 80935,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 7533,
          "onlyTarget": 705,
          "onlyReference": 83907,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 6888,
          "onlyTarget": 1350,
          "onlyReference": 76312,
          "minErrors": 66,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 8091,
          "onlyTarget": 147,
          "onlyReference": 90909,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 7741,
          "onlyTarget": 497,
          "onlyReference": 86009,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 6835,
          "onlyTarget": 1403,
          "onlyReference": 76365,
          "minErrors": 66,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 7519,
          "onlyTarget": 719,
          "onlyReference": 83598,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 7583,
          "onlyTarget": 655,
          "onlyReference": 84518,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 7622,
          "onlyTarget": 616,
          "onlyReference": 84384,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 6999,
          "onlyTarget": 1239,
          "onlyReference": 77536,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 7286,
          "onlyTarget": 952,
          "onlyReference": 81140,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 8106,
          "onlyTarget": 132,
          "onlyReference": 90198,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 6961,
          "onlyTarget": 1277,
          "onlyReference": 77546,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 6996,
          "onlyTarget": 1242,
          "onlyReference": 77572,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 6744,
          "onlyTarget": 1494,
          "onlyReference": 74415,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 8075,
          "onlyTarget": 163,
          "onlyReference": 89796,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 6728,
          "onlyTarget": 1510,
          "onlyReference": 74816,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 6734,
          "onlyTarget": 1504,
          "onlyReference": 74812,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 7377,
          "onlyTarget": 861,
          "onlyReference": 81935,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 6690,
          "onlyTarget": 1548,
          "onlyReference": 74414,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 7517,
          "onlyTarget": 721,
          "onlyReference": 83801,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 7326,
          "onlyTarget": 912,
          "onlyReference": 81965,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 6792,
          "onlyTarget": 1446,
          "onlyReference": 75137,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 6692,
          "onlyTarget": 1546,
          "onlyReference": 74582,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 7754,
          "onlyTarget": 484,
          "onlyReference": 86536,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 6847,
          "onlyTarget": 1391,
          "onlyReference": 76577,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 6589,
          "onlyTarget": 1649,
          "onlyReference": 73411,
          "minErrors": 67,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 8238,
          "onlyTarget": 0,
          "onlyReference": 91762,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 7605,
          "onlyTarget": 633,
          "onlyReference": 84534,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 7305,
          "onlyTarget": 933,
          "onlyReference": 81331,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 7503,
          "onlyTarget": 735,
          "onlyReference": 83142,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 7503,
          "onlyTarget": 735,
          "onlyReference": 83142,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 7322,
          "onlyTarget": 916,
          "onlyReference": 81403,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 7849,
          "onlyTarget": 389,
          "onlyReference": 87740,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 7012,
          "onlyTarget": 1226,
          "onlyReference": 78265,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 7294,
          "onlyTarget": 944,
          "onlyReference": 81316,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 8009,
          "onlyTarget": 229,
          "onlyReference": 90631,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 8212,
          "onlyTarget": 26,
          "onlyReference": 91688,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 8156,
          "onlyTarget": 82,
          "onlyReference": 91744,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 7618,
          "onlyTarget": 620,
          "onlyReference": 85982,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 7922,
          "onlyTarget": 316,
          "onlyReference": 89278,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 8212,
          "onlyTarget": 26,
          "onlyReference": 91688,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 789,
          "onlyTarget": 7449,
          "onlyReference": 9211,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 826,
          "onlyTarget": 7412,
          "onlyReference": 9174,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 913,
          "onlyTarget": 7325,
          "onlyReference": 9087,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 336,
          "onlyTarget": 7902,
          "onlyReference": 3714,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 3100,
          "onlyTarget": 5138,
          "onlyReference": 34340,
          "minErrors": 24,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 1650,
          "onlyTarget": 6588,
          "onlyReference": 17890,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 676,
          "onlyTarget": 7562,
          "onlyReference": 6884,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 1400,
          "onlyTarget": 6838,
          "onlyReference": 15880,
          "minErrors": 7,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 3888,
          "onlyTarget": 4350,
          "onlyReference": 41384,
          "minErrors": 33,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 0,
          "onlyTarget": 8238,
          "onlyReference": 760,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 2456,
          "onlyTarget": 5782,
          "onlyReference": 26344,
          "minErrors": 16,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 1390,
          "onlyTarget": 6848,
          "onlyReference": 12909,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 499,
          "onlyTarget": 7739,
          "onlyReference": 5261,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 86,
          "onlyTarget": 8152,
          "onlyReference": 794,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 38,
          "onlyTarget": 8200,
          "onlyReference": 602,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 5165,
          "onlyTarget": 3073,
          "onlyReference": 57783,
          "minErrors": 49,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 8087,
          "onlyTarget": 151,
          "onlyReference": 90403,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 7600,
          "onlyTarget": 638,
          "onlyReference": 84624,
          "minErrors": 66,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 7741,
          "onlyTarget": 497,
          "onlyReference": 86009,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 8212,
          "onlyTarget": 26,
          "onlyReference": 91378,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 74,
          "onlyTarget": 8164,
          "onlyReference": 758,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 36,
          "onlyTarget": 8202,
          "onlyReference": 412,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 18,
          "onlyTarget": 8220,
          "onlyReference": 102,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 23,
          "onlyTarget": 8215,
          "onlyReference": 263,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 17,
          "onlyTarget": 8221,
          "onlyReference": 109,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 11,
          "onlyTarget": 8227,
          "onlyReference": 110,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 19,
          "onlyTarget": 8219,
          "onlyReference": 49,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 82,
          "onlyTarget": 8156,
          "onlyReference": 673,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 43,
          "onlyTarget": 8195,
          "onlyReference": 507,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 26,
          "onlyTarget": 8212,
          "onlyReference": 196,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "L": 3,
      "K": 90922,
      "globalMinErrors": 75,
      "positiveReferences": 83,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 45446,
          "onlyTarget": 45476,
          "onlyReference": 4554,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 30327,
          "onlyTarget": 60595,
          "onlyReference": 3007,
          "minErrors": 17,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 18172,
          "onlyTarget": 72750,
          "onlyReference": 1828,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 13006,
          "onlyTarget": 77916,
          "onlyReference": 1280,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 8124,
          "onlyTarget": 82798,
          "onlyReference": 967,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 7005,
          "onlyTarget": 83917,
          "onlyReference": 688,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 51353,
          "onlyTarget": 39569,
          "onlyReference": 5187,
          "minErrors": 31,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 60912,
          "onlyTarget": 30010,
          "onlyReference": 6116,
          "minErrors": 38,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 55292,
          "onlyTarget": 35630,
          "onlyReference": 5502,
          "minErrors": 47,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 44934,
          "onlyTarget": 45988,
          "onlyReference": 4396,
          "minErrors": 33,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 13840,
          "onlyTarget": 77082,
          "onlyReference": 1213,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 31430,
          "onlyTarget": 59492,
          "onlyReference": 3058,
          "minErrors": 24,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 88988,
          "onlyTarget": 1934,
          "onlyReference": 8874,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 88970,
          "onlyTarget": 1952,
          "onlyReference": 8776,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 86343,
          "onlyTarget": 4579,
          "onlyReference": 8427,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 88970,
          "onlyTarget": 1952,
          "onlyReference": 8776,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 72746,
          "onlyTarget": 18176,
          "onlyReference": 7254,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 72760,
          "onlyTarget": 18162,
          "onlyReference": 7240,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 72829,
          "onlyTarget": 18093,
          "onlyReference": 7171,
          "minErrors": 65,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 72760,
          "onlyTarget": 18162,
          "onlyReference": 7240,
          "minErrors": 67,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 72746,
          "onlyTarget": 18176,
          "onlyReference": 7254,
          "minErrors": 66,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 72753,
          "onlyTarget": 18169,
          "onlyReference": 7247,
          "minErrors": 69,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 76356,
          "onlyTarget": 14566,
          "onlyReference": 7644,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 72742,
          "onlyTarget": 18180,
          "onlyReference": 7258,
          "minErrors": 72,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 85314,
          "onlyTarget": 5608,
          "onlyReference": 8436,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 80325,
          "onlyTarget": 10597,
          "onlyReference": 7875,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 83363,
          "onlyTarget": 7559,
          "onlyReference": 8077,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 75712,
          "onlyTarget": 15210,
          "onlyReference": 7488,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 90096,
          "onlyTarget": 826,
          "onlyReference": 8904,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 85279,
          "onlyTarget": 5643,
          "onlyReference": 8471,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 75723,
          "onlyTarget": 15199,
          "onlyReference": 7477,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 82853,
          "onlyTarget": 8069,
          "onlyReference": 8264,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 83731,
          "onlyTarget": 7191,
          "onlyReference": 8370,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 83721,
          "onlyTarget": 7201,
          "onlyReference": 8285,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 76879,
          "onlyTarget": 14043,
          "onlyReference": 7656,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 80439,
          "onlyTarget": 10483,
          "onlyReference": 7987,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 89368,
          "onlyTarget": 1554,
          "onlyReference": 8936,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 76812,
          "onlyTarget": 14110,
          "onlyReference": 7695,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 76906,
          "onlyTarget": 14016,
          "onlyReference": 7662,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 73807,
          "onlyTarget": 17115,
          "onlyReference": 7352,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 88993,
          "onlyTarget": 1929,
          "onlyReference": 8878,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 74145,
          "onlyTarget": 16777,
          "onlyReference": 7399,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 74220,
          "onlyTarget": 16702,
          "onlyReference": 7326,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 81276,
          "onlyTarget": 9646,
          "onlyReference": 8036,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 73775,
          "onlyTarget": 17147,
          "onlyReference": 7329,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 83023,
          "onlyTarget": 7899,
          "onlyReference": 8295,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 81192,
          "onlyTarget": 9730,
          "onlyReference": 8099,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 74486,
          "onlyTarget": 16436,
          "onlyReference": 7443,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 73984,
          "onlyTarget": 16938,
          "onlyReference": 7290,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 85798,
          "onlyTarget": 5124,
          "onlyReference": 8492,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 75983,
          "onlyTarget": 14939,
          "onlyReference": 7441,
          "minErrors": 73,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 72742,
          "onlyTarget": 18180,
          "onlyReference": 7258,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 90922,
          "onlyTarget": 0,
          "onlyReference": 9078,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 83752,
          "onlyTarget": 7170,
          "onlyReference": 8387,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 80577,
          "onlyTarget": 10345,
          "onlyReference": 8059,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 82382,
          "onlyTarget": 8540,
          "onlyReference": 8263,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 82382,
          "onlyTarget": 8540,
          "onlyReference": 8263,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 80656,
          "onlyTarget": 10266,
          "onlyReference": 8069,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 86916,
          "onlyTarget": 4006,
          "onlyReference": 8673,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 77546,
          "onlyTarget": 13376,
          "onlyReference": 7731,
          "minErrors": 74,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 80567,
          "onlyTarget": 10355,
          "onlyReference": 8043,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 89943,
          "onlyTarget": 979,
          "onlyReference": 8697,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 90860,
          "onlyTarget": 62,
          "onlyReference": 9040,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 90922,
          "onlyTarget": 0,
          "onlyReference": 8978,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 85326,
          "onlyTarget": 5596,
          "onlyReference": 8274,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 88636,
          "onlyTarget": 2286,
          "onlyReference": 8564,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 90860,
          "onlyTarget": 62,
          "onlyReference": 9040,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 9001,
          "onlyTarget": 81921,
          "onlyReference": 999,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 8964,
          "onlyTarget": 81958,
          "onlyReference": 1036,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 9003,
          "onlyTarget": 81919,
          "onlyReference": 997,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 3634,
          "onlyTarget": 87288,
          "onlyReference": 416,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 34108,
          "onlyTarget": 56814,
          "onlyReference": 3332,
          "minErrors": 25,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 17720,
          "onlyTarget": 73202,
          "onlyReference": 1820,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 6830,
          "onlyTarget": 84092,
          "onlyReference": 730,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 15768,
          "onlyTarget": 75154,
          "onlyReference": 1512,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 41086,
          "onlyTarget": 49836,
          "onlyReference": 4186,
          "minErrors": 34,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 760,
          "onlyTarget": 90162,
          "onlyReference": 0,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 26186,
          "onlyTarget": 64736,
          "onlyReference": 2614,
          "minErrors": 16,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 12603,
          "onlyTarget": 78319,
          "onlyReference": 1696,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 5187,
          "onlyTarget": 85735,
          "onlyReference": 573,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 794,
          "onlyTarget": 90128,
          "onlyReference": 86,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 600,
          "onlyTarget": 90322,
          "onlyReference": 40,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 57216,
          "onlyTarget": 33706,
          "onlyReference": 5732,
          "minErrors": 53,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 89627,
          "onlyTarget": 1295,
          "onlyReference": 8863,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 83880,
          "onlyTarget": 7042,
          "onlyReference": 8344,
          "minErrors": 70,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 85279,
          "onlyTarget": 5643,
          "onlyReference": 8471,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 90548,
          "onlyTarget": 374,
          "onlyReference": 9042,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 730,
          "onlyTarget": 90192,
          "onlyReference": 102,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 408,
          "onlyTarget": 90514,
          "onlyReference": 40,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 90,
          "onlyTarget": 90832,
          "onlyReference": 30,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 257,
          "onlyTarget": 90665,
          "onlyReference": 29,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 94,
          "onlyTarget": 90828,
          "onlyReference": 32,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 107,
          "onlyTarget": 90815,
          "onlyReference": 14,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 43,
          "onlyTarget": 90879,
          "onlyReference": 25,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 665,
          "onlyTarget": 90257,
          "onlyReference": 90,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 507,
          "onlyTarget": 90415,
          "onlyReference": 43,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 196,
          "onlyTarget": 90726,
          "onlyReference": 26,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "L": 4,
      "K": 764,
      "globalMinErrors": 4,
      "positiveReferences": 69,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 386,
          "onlyTarget": 378,
          "onlyReference": 49614,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 263,
          "onlyTarget": 501,
          "onlyReference": 33071,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 149,
          "onlyTarget": 615,
          "onlyReference": 19851,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 115,
          "onlyTarget": 649,
          "onlyReference": 14171,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 55,
          "onlyTarget": 709,
          "onlyReference": 9036,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 61,
          "onlyTarget": 703,
          "onlyReference": 7632,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 418,
          "onlyTarget": 346,
          "onlyReference": 56122,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 503,
          "onlyTarget": 261,
          "onlyReference": 66525,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 473,
          "onlyTarget": 291,
          "onlyReference": 60321,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 396,
          "onlyTarget": 368,
          "onlyReference": 48934,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 72,
          "onlyTarget": 692,
          "onlyReference": 14981,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 273,
          "onlyTarget": 491,
          "onlyReference": 34215,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 746,
          "onlyTarget": 18,
          "onlyReference": 97116,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 678,
          "onlyTarget": 86,
          "onlyReference": 97068,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 512,
          "onlyTarget": 252,
          "onlyReference": 94258,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 714,
          "onlyTarget": 50,
          "onlyReference": 97032,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 593,
          "onlyTarget": 171,
          "onlyReference": 79407,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 520,
          "onlyTarget": 244,
          "onlyReference": 79480,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 521,
          "onlyTarget": 243,
          "onlyReference": 79479,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 600,
          "onlyTarget": 164,
          "onlyReference": 79400,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 615,
          "onlyTarget": 149,
          "onlyReference": 79385,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 590,
          "onlyTarget": 174,
          "onlyReference": 79410,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 651,
          "onlyTarget": 113,
          "onlyReference": 83349,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 565,
          "onlyTarget": 199,
          "onlyReference": 79435,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 684,
          "onlyTarget": 80,
          "onlyReference": 93066,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 564,
          "onlyTarget": 200,
          "onlyReference": 87636,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 504,
          "onlyTarget": 260,
          "onlyReference": 90936,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 550,
          "onlyTarget": 214,
          "onlyReference": 82650,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 755,
          "onlyTarget": 9,
          "onlyReference": 98245,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 672,
          "onlyTarget": 92,
          "onlyReference": 93078,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 590,
          "onlyTarget": 174,
          "onlyReference": 82610,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 677,
          "onlyTarget": 87,
          "onlyReference": 90440,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 713,
          "onlyTarget": 51,
          "onlyReference": 91388,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 605,
          "onlyTarget": 159,
          "onlyReference": 91401,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 599,
          "onlyTarget": 165,
          "onlyReference": 83936,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 645,
          "onlyTarget": 119,
          "onlyReference": 87781,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 755,
          "onlyTarget": 9,
          "onlyReference": 97549,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 673,
          "onlyTarget": 91,
          "onlyReference": 83834,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 615,
          "onlyTarget": 149,
          "onlyReference": 83953,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 558,
          "onlyTarget": 206,
          "onlyReference": 80601,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 729,
          "onlyTarget": 35,
          "onlyReference": 97142,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 612,
          "onlyTarget": 152,
          "onlyReference": 80932,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 540,
          "onlyTarget": 224,
          "onlyReference": 81006,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 601,
          "onlyTarget": 163,
          "onlyReference": 88711,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 578,
          "onlyTarget": 186,
          "onlyReference": 80526,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 709,
          "onlyTarget": 55,
          "onlyReference": 90609,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 701,
          "onlyTarget": 63,
          "onlyReference": 88590,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 595,
          "onlyTarget": 169,
          "onlyReference": 81334,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 546,
          "onlyTarget": 218,
          "onlyReference": 80728,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 682,
          "onlyTarget": 82,
          "onlyReference": 93608,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 542,
          "onlyTarget": 222,
          "onlyReference": 82882,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 614,
          "onlyTarget": 150,
          "onlyReference": 79386,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 764,
          "onlyTarget": 0,
          "onlyReference": 99236,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 715,
          "onlyTarget": 49,
          "onlyReference": 91424,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 687,
          "onlyTarget": 77,
          "onlyReference": 87949,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 691,
          "onlyTarget": 73,
          "onlyReference": 89954,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 691,
          "onlyTarget": 73,
          "onlyReference": 89954,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 679,
          "onlyTarget": 85,
          "onlyReference": 88046,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 749,
          "onlyTarget": 15,
          "onlyReference": 94840,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 657,
          "onlyTarget": 107,
          "onlyReference": 84620,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 683,
          "onlyTarget": 81,
          "onlyReference": 87927,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 648,
          "onlyTarget": 116,
          "onlyReference": 97992,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 764,
          "onlyTarget": 0,
          "onlyReference": 99136,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 764,
          "onlyTarget": 0,
          "onlyReference": 99136,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 616,
          "onlyTarget": 148,
          "onlyReference": 92984,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 602,
          "onlyTarget": 162,
          "onlyReference": 96598,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 764,
          "onlyTarget": 0,
          "onlyReference": 99136,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 190,
          "onlyTarget": 574,
          "onlyReference": 9810,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 181,
          "onlyTarget": 583,
          "onlyReference": 9819,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 66,
          "onlyTarget": 698,
          "onlyReference": 9934,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 72,
          "onlyTarget": 692,
          "onlyReference": 3978,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 214,
          "onlyTarget": 550,
          "onlyReference": 37226,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 154,
          "onlyTarget": 610,
          "onlyReference": 19386,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 46,
          "onlyTarget": 718,
          "onlyReference": 7514,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 104,
          "onlyTarget": 660,
          "onlyReference": 17176,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 276,
          "onlyTarget": 488,
          "onlyReference": 44996,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 0,
          "onlyTarget": 764,
          "onlyReference": 760,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 152,
          "onlyTarget": 612,
          "onlyReference": 28648,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 292,
          "onlyTarget": 472,
          "onlyReference": 14007,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 69,
          "onlyTarget": 695,
          "onlyReference": 5691,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 0,
          "onlyTarget": 764,
          "onlyReference": 880,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 2,
          "onlyTarget": 762,
          "onlyReference": 638,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 515,
          "onlyTarget": 249,
          "onlyReference": 62433,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 718,
          "onlyTarget": 46,
          "onlyReference": 97772,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 680,
          "onlyTarget": 84,
          "onlyReference": 91544,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 672,
          "onlyTarget": 92,
          "onlyReference": 93078,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 764,
          "onlyTarget": 0,
          "onlyReference": 98826,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 14,
          "onlyTarget": 750,
          "onlyReference": 818,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 4,
          "onlyTarget": 760,
          "onlyReference": 444,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 2,
          "onlyTarget": 762,
          "onlyReference": 118,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 6,
          "onlyTarget": 758,
          "onlyReference": 280,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 9,
          "onlyTarget": 755,
          "onlyReference": 117,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 2,
          "onlyTarget": 762,
          "onlyReference": 119,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 0,
          "onlyTarget": 764,
          "onlyReference": 68,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 8,
          "onlyTarget": 756,
          "onlyReference": 747,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 0,
          "onlyTarget": 764,
          "onlyReference": 550,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 0,
          "onlyTarget": 764,
          "onlyReference": 222,
          "minErrors": 0,
          "pass": false
        }
      ]
    }
  ],
  "priorFingerprintsUnchanged": true,
  "decision": "archive negative; no registration"
}
```
