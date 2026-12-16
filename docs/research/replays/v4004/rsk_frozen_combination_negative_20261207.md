# RSK frozen combination gate — negative acceptance ledger

Date: 2026-12-07. INTERNAL/AI_AUTHORED. PL5-R1/R2/R5.

## Single task and acceptance
Frozen gate reconciliation against 97 research configurations. Gate: nonempty intersection of at most 100 members, both strict marginal differences, positive conditional Boolean difference. No parameter changes. Source e09eb43dd227d601f27f13e753b7705312777e17: 9/9 workflows successful (8 PR and 1 push). Static run https://github.com/meilin2026dh/pl5/actions/runs/47717679220; Ubuntu job 146297706293, Windows job 146297706634. Parsed records match field-for-field, all 485 rows. Independently recomputed each gate flag, row count, target cardinality conservation, positive conditional difference count, capacity/marginal count and error bound directly from logs. Prior semantic fingerprints unchanged.

| Shape | K | Global minimum Boolean errors | Positive conditional difference | Capacity and strict marginals | Full gate pass |
|---|---:|---:|---:|---:|---:|
| 4,1 | 20592 | 110 | 83 | 6 | 0 |
| 3,2 | 24750 | 143 | 84 | 5 | 0 |
| 3,1,1 | 28512 | 153 | 83 | 6 | 0 |
| 2,2,1 | 16500 | 99 | 83 | 9 | 0 |
| 2,1,1,1 | 7392 | 44 | 80 | 13 | 0 |

Labels 0 and 6 already had zero independent structural contribution. None of the 485 frozen pair outcomes satisfies the full gate. The 39 pairs meeting capacity and strict marginals have zero conditional Boolean difference. Archive the family without registration; preserve 97 research and 87 default configurations. This result concerns the frozen pair gate only, not all higher-order combinations. Reproduction: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Full integrated run verified using GitHub Actions logs, not locally repeated in this round.

## Mission and delivery audit
初心符合性审查：符合。Authorized mission: growing explainable filtering library and reproducible candidate-set compression. R1/R2 partial, R3/R4 unmeasured, R5 unchanged. This round closes a falsifiable candidate family and preserves all negative outcomes. Classical Greene/RSK structure; no mathematical originality claim. V3 cross-platform structural gate, N1 inherited inventory comparison, E1 static development. Reuse source commit's prior cross-discussion calibration (earliest primary wording unverified; comparison nonexhaustive). Main c0e38040 unchanged; baseline branches and draft PR11 b5687f5e and PR13 53425be6 match; Issue12 open; PR34 isolated draft. Retain previous F11 negative ledger cf36b1f4 and prior failure lineage. No historical input, historical retrospective coverage or compute-cost advantage established. Chosen standalone audit ledger follows prior negative family convention; no code or registry modification. Next sole task: explore a different mathematical filtering operator with full-domain independent implementation and residual partition comparison against 97 configurations; no further expansion of this RSK family under the current gate.

## Exact dual-platform ledger
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "task": "RSK frozen combination gate, exact pair ledger",
  "source": "121f893d3ad57a695f5e4712afda57be8f9c5ab7",
  "referenceCount": 97,
  "defaultCount": 87,
  "atoms": 99500,
  "residualAtoms": 418,
  "residualMembers": 918,
  "cap": 100,
  "excludedLabels": [
    0,
    6
  ],
  "pairChecks": 485,
  "family": [
    {
      "shape": "4,1",
      "L": 1,
      "K": 20592,
      "globalMinErrors": 110,
      "positiveReferences": 83,
      "capacityAndMarginals": 6,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 9261,
          "onlyTarget": 11331,
          "onlyReference": 40739,
          "minErrors": 49,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 6864,
          "onlyTarget": 13728,
          "onlyReference": 26470,
          "minErrors": 24,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 2632,
          "onlyTarget": 17960,
          "onlyReference": 17368,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 2943,
          "onlyTarget": 17649,
          "onlyReference": 11343,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 2360,
          "onlyTarget": 18232,
          "onlyReference": 6731,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 1582,
          "onlyTarget": 19010,
          "onlyReference": 6111,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 10361,
          "onlyTarget": 10231,
          "onlyReference": 46179,
          "minErrors": 35,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 12838,
          "onlyTarget": 7754,
          "onlyReference": 54190,
          "minErrors": 48,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 13130,
          "onlyTarget": 7462,
          "onlyReference": 47664,
          "minErrors": 81,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 11772,
          "onlyTarget": 8820,
          "onlyReference": 37558,
          "minErrors": 49,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 3696,
          "onlyTarget": 16896,
          "onlyReference": 11357,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 7228,
          "onlyTarget": 13364,
          "onlyReference": 27260,
          "minErrors": 36,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 20098,
          "onlyTarget": 494,
          "onlyReference": 77764,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 20592,
          "onlyTarget": 0,
          "onlyReference": 77154,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 18132,
          "onlyTarget": 2460,
          "onlyReference": 76638,
          "minErrors": 107,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 20502,
          "onlyTarget": 90,
          "onlyReference": 77244,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 15396,
          "onlyTarget": 5196,
          "onlyReference": 64604,
          "minErrors": 97,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 17022,
          "onlyTarget": 3570,
          "onlyReference": 62978,
          "minErrors": 105,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 17532,
          "onlyTarget": 3060,
          "onlyReference": 62468,
          "minErrors": 104,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 17022,
          "onlyTarget": 3570,
          "onlyReference": 62978,
          "minErrors": 106,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 15396,
          "onlyTarget": 5196,
          "onlyReference": 64604,
          "minErrors": 100,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 16642,
          "onlyTarget": 3950,
          "onlyReference": 63358,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 17080,
          "onlyTarget": 3512,
          "onlyReference": 66920,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 15866,
          "onlyTarget": 4726,
          "onlyReference": 64134,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 18800,
          "onlyTarget": 1792,
          "onlyReference": 74950,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 17556,
          "onlyTarget": 3036,
          "onlyReference": 70644,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 16992,
          "onlyTarget": 3600,
          "onlyReference": 74448,
          "minErrors": 100,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 16024,
          "onlyTarget": 4568,
          "onlyReference": 67176,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 20412,
          "onlyTarget": 180,
          "onlyReference": 78588,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 18800,
          "onlyTarget": 1792,
          "onlyReference": 74950,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 17448,
          "onlyTarget": 3144,
          "onlyReference": 65752,
          "minErrors": 104,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 18769,
          "onlyTarget": 1823,
          "onlyReference": 72348,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 19003,
          "onlyTarget": 1589,
          "onlyReference": 73098,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 19018,
          "onlyTarget": 1574,
          "onlyReference": 72988,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 17424,
          "onlyTarget": 3168,
          "onlyReference": 67111,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 18210,
          "onlyTarget": 2382,
          "onlyReference": 70216,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 20269,
          "onlyTarget": 323,
          "onlyReference": 78035,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 17350,
          "onlyTarget": 3242,
          "onlyReference": 67157,
          "minErrors": 106,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 17465,
          "onlyTarget": 3127,
          "onlyReference": 67103,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 16886,
          "onlyTarget": 3706,
          "onlyReference": 64273,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 20111,
          "onlyTarget": 481,
          "onlyReference": 77760,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 17010,
          "onlyTarget": 3582,
          "onlyReference": 64534,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 17152,
          "onlyTarget": 3440,
          "onlyReference": 64394,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 18506,
          "onlyTarget": 2086,
          "onlyReference": 70806,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 16776,
          "onlyTarget": 3816,
          "onlyReference": 64328,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 18865,
          "onlyTarget": 1727,
          "onlyReference": 72453,
          "minErrors": 106,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 18357,
          "onlyTarget": 2235,
          "onlyReference": 70934,
          "minErrors": 102,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 17097,
          "onlyTarget": 3495,
          "onlyReference": 64832,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 16865,
          "onlyTarget": 3727,
          "onlyReference": 64409,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 18816,
          "onlyTarget": 1776,
          "onlyReference": 75474,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 16448,
          "onlyTarget": 4144,
          "onlyReference": 66976,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 15866,
          "onlyTarget": 4726,
          "onlyReference": 64134,
          "minErrors": 106,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 20592,
          "onlyTarget": 0,
          "onlyReference": 79408,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 18965,
          "onlyTarget": 1627,
          "onlyReference": 73174,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 18285,
          "onlyTarget": 2307,
          "onlyReference": 70351,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 18650,
          "onlyTarget": 1942,
          "onlyReference": 71995,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 18650,
          "onlyTarget": 1942,
          "onlyReference": 71995,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 18313,
          "onlyTarget": 2279,
          "onlyReference": 70412,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 19706,
          "onlyTarget": 886,
          "onlyReference": 75883,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 17590,
          "onlyTarget": 3002,
          "onlyReference": 67687,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 18360,
          "onlyTarget": 2232,
          "onlyReference": 70250,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 19872,
          "onlyTarget": 720,
          "onlyReference": 78768,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 20584,
          "onlyTarget": 8,
          "onlyReference": 79316,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 20592,
          "onlyTarget": 0,
          "onlyReference": 79308,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 19546,
          "onlyTarget": 1046,
          "onlyReference": 74054,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 19992,
          "onlyTarget": 600,
          "onlyReference": 77208,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 20584,
          "onlyTarget": 8,
          "onlyReference": 79316,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 1835,
          "onlyTarget": 18757,
          "onlyReference": 8165,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 2260,
          "onlyTarget": 18332,
          "onlyReference": 7740,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 2495,
          "onlyTarget": 18097,
          "onlyReference": 7505,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 660,
          "onlyTarget": 19932,
          "onlyReference": 3390,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 5792,
          "onlyTarget": 14800,
          "onlyReference": 31648,
          "minErrors": 20,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 3600,
          "onlyTarget": 16992,
          "onlyReference": 15940,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 0,
          "onlyTarget": 20592,
          "onlyReference": 7560,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 2592,
          "onlyTarget": 18000,
          "onlyReference": 14688,
          "minErrors": 9,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 8154,
          "onlyTarget": 12438,
          "onlyReference": 37118,
          "minErrors": 41,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 148,
          "onlyTarget": 20444,
          "onlyReference": 612,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 5608,
          "onlyTarget": 14984,
          "onlyReference": 23192,
          "minErrors": 13,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 3043,
          "onlyTarget": 17549,
          "onlyReference": 11256,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 1150,
          "onlyTarget": 19442,
          "onlyReference": 4610,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 136,
          "onlyTarget": 20456,
          "onlyReference": 744,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 176,
          "onlyTarget": 20416,
          "onlyReference": 464,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 14664,
          "onlyTarget": 5928,
          "onlyReference": 48284,
          "minErrors": 92,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 20064,
          "onlyTarget": 528,
          "onlyReference": 78426,
          "minErrors": 109,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 18576,
          "onlyTarget": 2016,
          "onlyReference": 73648,
          "minErrors": 104,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 18800,
          "onlyTarget": 1792,
          "onlyReference": 74950,
          "minErrors": 108,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 20464,
          "onlyTarget": 128,
          "onlyReference": 79126,
          "minErrors": 110,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 204,
          "onlyTarget": 20388,
          "onlyReference": 628,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 127,
          "onlyTarget": 20465,
          "onlyReference": 321,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 21,
          "onlyTarget": 20571,
          "onlyReference": 99,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 23,
          "onlyTarget": 20569,
          "onlyReference": 263,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 25,
          "onlyTarget": 20567,
          "onlyReference": 101,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 40,
          "onlyTarget": 20552,
          "onlyReference": 81,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 5,
          "onlyTarget": 20587,
          "onlyReference": 63,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 349,
          "onlyTarget": 20243,
          "onlyReference": 406,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 126,
          "onlyTarget": 20466,
          "onlyReference": 424,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 56,
          "onlyTarget": 20536,
          "onlyReference": 166,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "shape": "3,2",
      "L": 2,
      "K": 24750,
      "globalMinErrors": 143,
      "positiveReferences": 84,
      "capacityAndMarginals": 5,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 12200,
          "onlyTarget": 12550,
          "onlyReference": 37800,
          "minErrors": 82,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 8250,
          "onlyTarget": 16500,
          "onlyReference": 25084,
          "minErrors": 38,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 4190,
          "onlyTarget": 20560,
          "onlyReference": 15810,
          "minErrors": 11,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 3535,
          "onlyTarget": 21215,
          "onlyReference": 10751,
          "minErrors": 7,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 2125,
          "onlyTarget": 22625,
          "onlyReference": 6966,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 1897,
          "onlyTarget": 22853,
          "onlyReference": 5796,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 13861,
          "onlyTarget": 10889,
          "onlyReference": 42679,
          "minErrors": 65,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 16628,
          "onlyTarget": 8122,
          "onlyReference": 50400,
          "minErrors": 84,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 15286,
          "onlyTarget": 9464,
          "onlyReference": 45508,
          "minErrors": 84,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 9840,
          "onlyTarget": 14910,
          "onlyReference": 39490,
          "minErrors": 52,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 1286,
          "onlyTarget": 23464,
          "onlyReference": 13767,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 8227,
          "onlyTarget": 16523,
          "onlyReference": 26261,
          "minErrors": 45,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 24400,
          "onlyTarget": 350,
          "onlyReference": 73462,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 24750,
          "onlyTarget": 0,
          "onlyReference": 72996,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 23610,
          "onlyTarget": 1140,
          "onlyReference": 71160,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 24660,
          "onlyTarget": 90,
          "onlyReference": 73086,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 22380,
          "onlyTarget": 2370,
          "onlyReference": 57620,
          "minErrors": 138,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 18450,
          "onlyTarget": 6300,
          "onlyReference": 61550,
          "minErrors": 133,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 17340,
          "onlyTarget": 7410,
          "onlyReference": 62660,
          "minErrors": 126,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 18450,
          "onlyTarget": 6300,
          "onlyReference": 61550,
          "minErrors": 138,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 22380,
          "onlyTarget": 2370,
          "onlyReference": 57620,
          "minErrors": 136,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 19356,
          "onlyTarget": 5394,
          "onlyReference": 60644,
          "minErrors": 137,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 21294,
          "onlyTarget": 3456,
          "onlyReference": 62706,
          "minErrors": 135,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 19705,
          "onlyTarget": 5045,
          "onlyReference": 60295,
          "minErrors": 136,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 23000,
          "onlyTarget": 1750,
          "onlyReference": 70750,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 21882,
          "onlyTarget": 2868,
          "onlyReference": 66318,
          "minErrors": 139,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 22500,
          "onlyTarget": 2250,
          "onlyReference": 68940,
          "minErrors": 135,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 22218,
          "onlyTarget": 2532,
          "onlyReference": 60982,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 24420,
          "onlyTarget": 330,
          "onlyReference": 74580,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 23000,
          "onlyTarget": 1750,
          "onlyReference": 70750,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 19694,
          "onlyTarget": 5056,
          "onlyReference": 63506,
          "minErrors": 136,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 22534,
          "onlyTarget": 2216,
          "onlyReference": 68583,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 22756,
          "onlyTarget": 1994,
          "onlyReference": 69345,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 22802,
          "onlyTarget": 1948,
          "onlyReference": 69204,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 20897,
          "onlyTarget": 3853,
          "onlyReference": 63638,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 21822,
          "onlyTarget": 2928,
          "onlyReference": 66604,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 24287,
          "onlyTarget": 463,
          "onlyReference": 74017,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 20959,
          "onlyTarget": 3791,
          "onlyReference": 63548,
          "minErrors": 132,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 21006,
          "onlyTarget": 3744,
          "onlyReference": 63562,
          "minErrors": 141,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 20090,
          "onlyTarget": 4660,
          "onlyReference": 61069,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 24247,
          "onlyTarget": 503,
          "onlyReference": 73624,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 20279,
          "onlyTarget": 4471,
          "onlyReference": 61265,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 20353,
          "onlyTarget": 4397,
          "onlyReference": 61193,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 22475,
          "onlyTarget": 2275,
          "onlyReference": 66837,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 20249,
          "onlyTarget": 4501,
          "onlyReference": 60855,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 22531,
          "onlyTarget": 2219,
          "onlyReference": 68787,
          "minErrors": 139,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 22116,
          "onlyTarget": 2634,
          "onlyReference": 67175,
          "minErrors": 137,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 20410,
          "onlyTarget": 4340,
          "onlyReference": 61519,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 20490,
          "onlyTarget": 4260,
          "onlyReference": 60784,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 23100,
          "onlyTarget": 1650,
          "onlyReference": 71190,
          "minErrors": 136,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 20410,
          "onlyTarget": 4340,
          "onlyReference": 63014,
          "minErrors": 139,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 19705,
          "onlyTarget": 5045,
          "onlyReference": 60295,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 24750,
          "onlyTarget": 0,
          "onlyReference": 75250,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 22809,
          "onlyTarget": 1941,
          "onlyReference": 69330,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 21911,
          "onlyTarget": 2839,
          "onlyReference": 66725,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 22470,
          "onlyTarget": 2280,
          "onlyReference": 68175,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 22470,
          "onlyTarget": 2280,
          "onlyReference": 68175,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 22033,
          "onlyTarget": 2717,
          "onlyReference": 66692,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 23743,
          "onlyTarget": 1007,
          "onlyReference": 71846,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 21154,
          "onlyTarget": 3596,
          "onlyReference": 64123,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 21877,
          "onlyTarget": 2873,
          "onlyReference": 66733,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 24300,
          "onlyTarget": 450,
          "onlyReference": 74340,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 24720,
          "onlyTarget": 30,
          "onlyReference": 75180,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 24660,
          "onlyTarget": 90,
          "onlyReference": 75240,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 22980,
          "onlyTarget": 1770,
          "onlyReference": 70620,
          "minErrors": 142,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 23490,
          "onlyTarget": 1260,
          "onlyReference": 73710,
          "minErrors": 141,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 24720,
          "onlyTarget": 30,
          "onlyReference": 75180,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 3025,
          "onlyTarget": 21725,
          "onlyReference": 6975,
          "minErrors": 10,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 2175,
          "onlyTarget": 22575,
          "onlyReference": 7825,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 1325,
          "onlyTarget": 23425,
          "onlyReference": 8675,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 1710,
          "onlyTarget": 23040,
          "onlyReference": 2340,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 8300,
          "onlyTarget": 16450,
          "onlyReference": 29140,
          "minErrors": 33,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 4678,
          "onlyTarget": 20072,
          "onlyReference": 14862,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 3528,
          "onlyTarget": 21222,
          "onlyReference": 4032,
          "minErrors": 7,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 3780,
          "onlyTarget": 20970,
          "onlyReference": 13500,
          "minErrors": 17,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 9658,
          "onlyTarget": 15092,
          "onlyReference": 35614,
          "minErrors": 49,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 212,
          "onlyTarget": 24538,
          "onlyReference": 548,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 6952,
          "onlyTarget": 17798,
          "onlyReference": 21848,
          "minErrors": 24,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 3726,
          "onlyTarget": 21024,
          "onlyReference": 10573,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 1507,
          "onlyTarget": 23243,
          "onlyReference": 4253,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 298,
          "onlyTarget": 24452,
          "onlyReference": 582,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 186,
          "onlyTarget": 24564,
          "onlyReference": 454,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 13776,
          "onlyTarget": 10974,
          "onlyReference": 49172,
          "minErrors": 119,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 24300,
          "onlyTarget": 450,
          "onlyReference": 74190,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 22650,
          "onlyTarget": 2100,
          "onlyReference": 69574,
          "minErrors": 136,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 23000,
          "onlyTarget": 1750,
          "onlyReference": 70750,
          "minErrors": 140,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 24630,
          "onlyTarget": 120,
          "onlyReference": 74960,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 195,
          "onlyTarget": 24555,
          "onlyReference": 637,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 107,
          "onlyTarget": 24643,
          "onlyReference": 341,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 17,
          "onlyTarget": 24733,
          "onlyReference": 103,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 108,
          "onlyTarget": 24642,
          "onlyReference": 178,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 27,
          "onlyTarget": 24723,
          "onlyReference": 99,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 35,
          "onlyTarget": 24715,
          "onlyReference": 86,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 9,
          "onlyTarget": 24741,
          "onlyReference": 59,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 120,
          "onlyTarget": 24630,
          "onlyReference": 635,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 104,
          "onlyTarget": 24646,
          "onlyReference": 446,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 63,
          "onlyTarget": 24687,
          "onlyReference": 159,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "shape": "3,1,1",
      "L": 3,
      "K": 28512,
      "globalMinErrors": 153,
      "positiveReferences": 83,
      "capacityAndMarginals": 6,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 14496,
          "onlyTarget": 14016,
          "onlyReference": 35504,
          "minErrors": 75,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 9504,
          "onlyTarget": 19008,
          "onlyReference": 23830,
          "minErrors": 37,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 6312,
          "onlyTarget": 22200,
          "onlyReference": 13688,
          "minErrors": 19,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 4073,
          "onlyTarget": 24439,
          "onlyReference": 10213,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 2142,
          "onlyTarget": 26370,
          "onlyReference": 6949,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 2196,
          "onlyTarget": 26316,
          "onlyReference": 5497,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 16380,
          "onlyTarget": 12132,
          "onlyReference": 40160,
          "minErrors": 62,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 19262,
          "onlyTarget": 9250,
          "onlyReference": 47766,
          "minErrors": 80,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 17102,
          "onlyTarget": 11410,
          "onlyReference": 43692,
          "minErrors": 94,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 14216,
          "onlyTarget": 14296,
          "onlyReference": 35114,
          "minErrors": 81,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 7212,
          "onlyTarget": 21300,
          "onlyReference": 7841,
          "minErrors": 9,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 10014,
          "onlyTarget": 18498,
          "onlyReference": 24474,
          "minErrors": 40,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 28016,
          "onlyTarget": 496,
          "onlyReference": 69846,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 28512,
          "onlyTarget": 0,
          "onlyReference": 69234,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 28152,
          "onlyTarget": 360,
          "onlyReference": 66618,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 28152,
          "onlyTarget": 360,
          "onlyReference": 69594,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 21636,
          "onlyTarget": 6876,
          "onlyReference": 58364,
          "minErrors": 138,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 23352,
          "onlyTarget": 5160,
          "onlyReference": 56648,
          "minErrors": 148,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 24072,
          "onlyTarget": 4440,
          "onlyReference": 55928,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 23352,
          "onlyTarget": 5160,
          "onlyReference": 56648,
          "minErrors": 147,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 21636,
          "onlyTarget": 6876,
          "onlyReference": 58364,
          "minErrors": 139,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 22140,
          "onlyTarget": 6372,
          "onlyReference": 57860,
          "minErrors": 150,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 23884,
          "onlyTarget": 4628,
          "onlyReference": 60116,
          "minErrors": 148,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 25326,
          "onlyTarget": 3186,
          "onlyReference": 54674,
          "minErrors": 146,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 27000,
          "onlyTarget": 1512,
          "onlyReference": 66750,
          "minErrors": 151,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 25480,
          "onlyTarget": 3032,
          "onlyReference": 62720,
          "minErrors": 150,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 26352,
          "onlyTarget": 2160,
          "onlyReference": 65088,
          "minErrors": 145,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 21576,
          "onlyTarget": 6936,
          "onlyReference": 61624,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 28032,
          "onlyTarget": 480,
          "onlyReference": 70968,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 27000,
          "onlyTarget": 1512,
          "onlyReference": 66750,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 23532,
          "onlyTarget": 4980,
          "onlyReference": 59668,
          "minErrors": 146,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 26073,
          "onlyTarget": 2439,
          "onlyReference": 65044,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 26252,
          "onlyTarget": 2260,
          "onlyReference": 65849,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 26455,
          "onlyTarget": 2057,
          "onlyReference": 65551,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 24299,
          "onlyTarget": 4213,
          "onlyReference": 60236,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 25335,
          "onlyTarget": 3177,
          "onlyReference": 63091,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 28030,
          "onlyTarget": 482,
          "onlyReference": 70274,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 24119,
          "onlyTarget": 4393,
          "onlyReference": 60388,
          "minErrors": 149,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 24129,
          "onlyTarget": 4383,
          "onlyReference": 60439,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 23432,
          "onlyTarget": 5080,
          "onlyReference": 57727,
          "minErrors": 151,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 27897,
          "onlyTarget": 615,
          "onlyReference": 69974,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 23138,
          "onlyTarget": 5374,
          "onlyReference": 58406,
          "minErrors": 151,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 23540,
          "onlyTarget": 4972,
          "onlyReference": 58006,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 25372,
          "onlyTarget": 3140,
          "onlyReference": 63940,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 23009,
          "onlyTarget": 5503,
          "onlyReference": 58095,
          "minErrors": 150,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 26046,
          "onlyTarget": 2466,
          "onlyReference": 65272,
          "minErrors": 149,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 25484,
          "onlyTarget": 3028,
          "onlyReference": 63807,
          "minErrors": 147,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 23310,
          "onlyTarget": 5202,
          "onlyReference": 58619,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 23067,
          "onlyTarget": 5445,
          "onlyReference": 58207,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 27216,
          "onlyTarget": 1296,
          "onlyReference": 67074,
          "minErrors": 148,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 24012,
          "onlyTarget": 4500,
          "onlyReference": 59412,
          "minErrors": 151,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 25326,
          "onlyTarget": 3186,
          "onlyReference": 54674,
          "minErrors": 146,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 28512,
          "onlyTarget": 0,
          "onlyReference": 71488,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 26280,
          "onlyTarget": 2232,
          "onlyReference": 65859,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 25318,
          "onlyTarget": 3194,
          "onlyReference": 63318,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 25784,
          "onlyTarget": 2728,
          "onlyReference": 64861,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 25784,
          "onlyTarget": 2728,
          "onlyReference": 64861,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 25230,
          "onlyTarget": 3282,
          "onlyReference": 63495,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 27138,
          "onlyTarget": 1374,
          "onlyReference": 68451,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 24220,
          "onlyTarget": 4292,
          "onlyReference": 61057,
          "minErrors": 151,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 25210,
          "onlyTarget": 3302,
          "onlyReference": 63400,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 28512,
          "onlyTarget": 0,
          "onlyReference": 70128,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 28504,
          "onlyTarget": 8,
          "onlyReference": 71396,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 28512,
          "onlyTarget": 0,
          "onlyReference": 71388,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 27388,
          "onlyTarget": 1124,
          "onlyReference": 66212,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 27912,
          "onlyTarget": 600,
          "onlyReference": 69288,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 28504,
          "onlyTarget": 8,
          "onlyReference": 71396,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 1600,
          "onlyTarget": 26912,
          "onlyReference": 8400,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 2800,
          "onlyTarget": 25712,
          "onlyReference": 7200,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 4200,
          "onlyTarget": 24312,
          "onlyReference": 5800,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 720,
          "onlyTarget": 27792,
          "onlyReference": 3330,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 11232,
          "onlyTarget": 17280,
          "onlyReference": 26208,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 5110,
          "onlyTarget": 23402,
          "onlyReference": 14430,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 504,
          "onlyTarget": 28008,
          "onlyReference": 7056,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 5184,
          "onlyTarget": 23328,
          "onlyReference": 12096,
          "minErrors": 20,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 17656,
          "onlyTarget": 10856,
          "onlyReference": 27616,
          "minErrors": 71,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 224,
          "onlyTarget": 28288,
          "onlyReference": 536,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 8238,
          "onlyTarget": 20274,
          "onlyReference": 20562,
          "minErrors": 28,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 3931,
          "onlyTarget": 24581,
          "onlyReference": 10368,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 1646,
          "onlyTarget": 26866,
          "onlyReference": 4114,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 204,
          "onlyTarget": 28308,
          "onlyReference": 676,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 160,
          "onlyTarget": 28352,
          "onlyReference": 480,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 16980,
          "onlyTarget": 11532,
          "onlyReference": 45968,
          "minErrors": 134,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 28224,
          "onlyTarget": 288,
          "onlyReference": 70266,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 26496,
          "onlyTarget": 2016,
          "onlyReference": 65728,
          "minErrors": 143,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 27000,
          "onlyTarget": 1512,
          "onlyReference": 66750,
          "minErrors": 152,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 28416,
          "onlyTarget": 96,
          "onlyReference": 71174,
          "minErrors": 153,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 234,
          "onlyTarget": 28278,
          "onlyReference": 598,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 109,
          "onlyTarget": 28403,
          "onlyReference": 339,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 42,
          "onlyTarget": 28470,
          "onlyReference": 78,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 47,
          "onlyTarget": 28465,
          "onlyReference": 239,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 39,
          "onlyTarget": 28473,
          "onlyReference": 87,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 24,
          "onlyTarget": 28488,
          "onlyReference": 97,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 10,
          "onlyTarget": 28502,
          "onlyReference": 58,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 236,
          "onlyTarget": 28276,
          "onlyReference": 519,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 115,
          "onlyTarget": 28397,
          "onlyReference": 435,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 48,
          "onlyTarget": 28464,
          "onlyReference": 174,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "shape": "2,2,1",
      "L": 4,
      "K": 16500,
      "globalMinErrors": 99,
      "positiveReferences": 83,
      "capacityAndMarginals": 9,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 8800,
          "onlyTarget": 7700,
          "onlyReference": 41200,
          "minErrors": 47,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 5490,
          "onlyTarget": 11010,
          "onlyReference": 27844,
          "minErrors": 15,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 4060,
          "onlyTarget": 12440,
          "onlyReference": 15940,
          "minErrors": 9,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 2358,
          "onlyTarget": 14142,
          "onlyReference": 11928,
          "minErrors": 4,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 1569,
          "onlyTarget": 14931,
          "onlyReference": 7522,
          "minErrors": 5,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 1273,
          "onlyTarget": 15227,
          "onlyReference": 6420,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 10098,
          "onlyTarget": 6402,
          "onlyReference": 46442,
          "minErrors": 37,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 11644,
          "onlyTarget": 4856,
          "onlyReference": 55384,
          "minErrors": 51,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 9526,
          "onlyTarget": 6974,
          "onlyReference": 51268,
          "minErrors": 64,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 6832,
          "onlyTarget": 9668,
          "onlyReference": 42498,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 898,
          "onlyTarget": 15602,
          "onlyReference": 14155,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 5663,
          "onlyTarget": 10837,
          "onlyReference": 28825,
          "minErrors": 24,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 16212,
          "onlyTarget": 288,
          "onlyReference": 81650,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 81246,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 16140,
          "onlyTarget": 360,
          "onlyReference": 78630,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 16140,
          "onlyTarget": 360,
          "onlyReference": 81606,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 14220,
          "onlyTarget": 2280,
          "onlyReference": 65780,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 12810,
          "onlyTarget": 3690,
          "onlyReference": 67190,
          "minErrors": 90,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 11940,
          "onlyTarget": 4560,
          "onlyReference": 68060,
          "minErrors": 86,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 12810,
          "onlyTarget": 3690,
          "onlyReference": 67190,
          "minErrors": 91,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 14220,
          "onlyTarget": 2280,
          "onlyReference": 65780,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 13366,
          "onlyTarget": 3134,
          "onlyReference": 66634,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 14546,
          "onlyTarget": 1954,
          "onlyReference": 69454,
          "minErrors": 94,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 12615,
          "onlyTarget": 3885,
          "onlyReference": 67385,
          "minErrors": 90,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 15750,
          "onlyTarget": 750,
          "onlyReference": 78000,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 14532,
          "onlyTarget": 1968,
          "onlyReference": 73668,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 74940,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 15328,
          "onlyTarget": 1172,
          "onlyReference": 67872,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 82500,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 15750,
          "onlyTarget": 750,
          "onlyReference": 78000,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 13744,
          "onlyTarget": 2756,
          "onlyReference": 69456,
          "minErrors": 93,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 14978,
          "onlyTarget": 1522,
          "onlyReference": 76139,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 15209,
          "onlyTarget": 1291,
          "onlyReference": 76892,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 14929,
          "onlyTarget": 1571,
          "onlyReference": 77077,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 13800,
          "onlyTarget": 2700,
          "onlyReference": 70735,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 14520,
          "onlyTarget": 1980,
          "onlyReference": 73906,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 16242,
          "onlyTarget": 258,
          "onlyReference": 82062,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 13962,
          "onlyTarget": 2538,
          "onlyReference": 70545,
          "minErrors": 91,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 13856,
          "onlyTarget": 2644,
          "onlyReference": 70712,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 13080,
          "onlyTarget": 3420,
          "onlyReference": 68079,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 16154,
          "onlyTarget": 346,
          "onlyReference": 81717,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 13291,
          "onlyTarget": 3209,
          "onlyReference": 68253,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 12850,
          "onlyTarget": 3650,
          "onlyReference": 68696,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 14455,
          "onlyTarget": 2045,
          "onlyReference": 74857,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 13304,
          "onlyTarget": 3196,
          "onlyReference": 67800,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 15058,
          "onlyTarget": 1442,
          "onlyReference": 76260,
          "minErrors": 97,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 14721,
          "onlyTarget": 1779,
          "onlyReference": 74570,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 13320,
          "onlyTarget": 3180,
          "onlyReference": 68609,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 13134,
          "onlyTarget": 3366,
          "onlyReference": 68140,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 15890,
          "onlyTarget": 610,
          "onlyReference": 78400,
          "minErrors": 97,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 14210,
          "onlyTarget": 2290,
          "onlyReference": 69214,
          "minErrors": 95,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 12615,
          "onlyTarget": 3885,
          "onlyReference": 67385,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 83500,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 15164,
          "onlyTarget": 1336,
          "onlyReference": 76975,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 14605,
          "onlyTarget": 1895,
          "onlyReference": 74031,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 15013,
          "onlyTarget": 1487,
          "onlyReference": 75632,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 15013,
          "onlyTarget": 1487,
          "onlyReference": 75632,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 14651,
          "onlyTarget": 1849,
          "onlyReference": 74074,
          "minErrors": 97,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 15827,
          "onlyTarget": 673,
          "onlyReference": 79762,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 14119,
          "onlyTarget": 2381,
          "onlyReference": 71158,
          "minErrors": 96,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 14651,
          "onlyTarget": 1849,
          "onlyReference": 73959,
          "minErrors": 97,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 82140,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 16480,
          "onlyTarget": 20,
          "onlyReference": 83420,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 16500,
          "onlyTarget": 0,
          "onlyReference": 83400,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 15208,
          "onlyTarget": 1292,
          "onlyReference": 78392,
          "minErrors": 98,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 16260,
          "onlyTarget": 240,
          "onlyReference": 80940,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 16480,
          "onlyTarget": 20,
          "onlyReference": 83420,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 2150,
          "onlyTarget": 14350,
          "onlyReference": 7850,
          "minErrors": 7,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 1550,
          "onlyTarget": 14950,
          "onlyReference": 8450,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 950,
          "onlyTarget": 15550,
          "onlyReference": 9050,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 960,
          "onlyTarget": 15540,
          "onlyReference": 3090,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 7300,
          "onlyTarget": 9200,
          "onlyReference": 30140,
          "minErrors": 25,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 2938,
          "onlyTarget": 13562,
          "onlyReference": 16602,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 3528,
          "onlyTarget": 12972,
          "onlyReference": 4032,
          "minErrors": 7,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 3420,
          "onlyTarget": 13080,
          "onlyReference": 13860,
          "minErrors": 18,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 6378,
          "onlyTarget": 10122,
          "onlyReference": 38894,
          "minErrors": 25,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 122,
          "onlyTarget": 16378,
          "onlyReference": 638,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 5012,
          "onlyTarget": 11488,
          "onlyReference": 23788,
          "minErrors": 13,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 2263,
          "onlyTarget": 14237,
          "onlyReference": 12036,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 959,
          "onlyTarget": 15541,
          "onlyReference": 4801,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 182,
          "onlyTarget": 16318,
          "onlyReference": 698,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 78,
          "onlyTarget": 16422,
          "onlyReference": 562,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 9812,
          "onlyTarget": 6688,
          "onlyReference": 53136,
          "minErrors": 80,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 16370,
          "onlyTarget": 130,
          "onlyReference": 82120,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 15450,
          "onlyTarget": 1050,
          "onlyReference": 76774,
          "minErrors": 93,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 15750,
          "onlyTarget": 750,
          "onlyReference": 78000,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 16460,
          "onlyTarget": 40,
          "onlyReference": 83130,
          "minErrors": 99,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 127,
          "onlyTarget": 16373,
          "onlyReference": 705,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 53,
          "onlyTarget": 16447,
          "onlyReference": 395,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 17,
          "onlyTarget": 16483,
          "onlyReference": 103,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 69,
          "onlyTarget": 16431,
          "onlyReference": 217,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 25,
          "onlyTarget": 16475,
          "onlyReference": 101,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 10,
          "onlyTarget": 16490,
          "onlyReference": 111,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 30,
          "onlyTarget": 16470,
          "onlyReference": 38,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 6,
          "onlyTarget": 16494,
          "onlyReference": 749,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 141,
          "onlyTarget": 16359,
          "onlyReference": 409,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 30,
          "onlyTarget": 16470,
          "onlyReference": 192,
          "minErrors": 0,
          "pass": false
        }
      ]
    },
    {
      "shape": "2,1,1,1",
      "L": 5,
      "K": 7392,
      "globalMinErrors": 44,
      "positiveReferences": 80,
      "capacityAndMarginals": 13,
      "qualifying": [],
      "ledger": [
        {
          "id": "reference:mod2_zero",
          "both": 4286,
          "onlyTarget": 3106,
          "onlyReference": 45714,
          "minErrors": 23,
          "pass": false
        },
        {
          "id": "reference:mod3_zero",
          "both": 2472,
          "onlyTarget": 4920,
          "onlyReference": 30862,
          "minErrors": 8,
          "pass": false
        },
        {
          "id": "reference:mod5_zero",
          "both": 2552,
          "onlyTarget": 4840,
          "onlyReference": 17448,
          "minErrors": 6,
          "pass": false
        },
        {
          "id": "reference:mod7_zero",
          "both": 1055,
          "onlyTarget": 6337,
          "onlyReference": 13231,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:mod11_zero",
          "both": 840,
          "onlyTarget": 6552,
          "onlyReference": 8251,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:mod13_zero",
          "both": 572,
          "onlyTarget": 6820,
          "onlyReference": 7121,
          "minErrors": 1,
          "pass": false
        },
        {
          "id": "reference:omega_ge3",
          "both": 4897,
          "onlyTarget": 2495,
          "onlyReference": 51643,
          "minErrors": 17,
          "pass": false
        },
        {
          "id": "reference:bigomega_ge3",
          "both": 5396,
          "onlyTarget": 1996,
          "onlyReference": 61632,
          "minErrors": 22,
          "pass": false
        },
        {
          "id": "reference:squarefree_one",
          "both": 4265,
          "onlyTarget": 3127,
          "onlyReference": 56529,
          "minErrors": 29,
          "pass": false
        },
        {
          "id": "reference:spectral_C1_gt_C2",
          "both": 4764,
          "onlyTarget": 2628,
          "onlyReference": 44566,
          "minErrors": 25,
          "pass": false
        },
        {
          "id": "reference:det_H_gt_0",
          "both": 1503,
          "onlyTarget": 5889,
          "onlyReference": 13550,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "reference:F3_squarefactor",
          "both": 2546,
          "onlyTarget": 4846,
          "onlyReference": 31942,
          "minErrors": 14,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_consecutive",
          "both": 7042,
          "onlyTarget": 350,
          "onlyReference": 90820,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_down",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 90354,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_equal",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 87378,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.adjacent_up",
          "both": 6552,
          "onlyTarget": 840,
          "onlyReference": 91194,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_1",
          "both": 4956,
          "onlyTarget": 2436,
          "onlyReference": 75044,
          "minErrors": 40,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_2",
          "both": 6342,
          "onlyTarget": 1050,
          "onlyReference": 73658,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_3",
          "both": 6972,
          "onlyTarget": 420,
          "onlyReference": 73028,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_4",
          "both": 6342,
          "onlyTarget": 1050,
          "onlyReference": 73658,
          "minErrors": 41,
          "pass": false
        },
        {
          "id": "legacy:legacy.digit_5",
          "both": 4956,
          "onlyTarget": 2436,
          "onlyReference": 75044,
          "minErrors": 38,
          "pass": false
        },
        {
          "id": "legacy:legacy.even_position_sum",
          "both": 6502,
          "onlyTarget": 890,
          "onlyReference": 73498,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.first_last_gap",
          "both": 5628,
          "onlyTarget": 1764,
          "onlyReference": 78372,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.head_sum",
          "both": 5266,
          "onlyTarget": 2126,
          "onlyReference": 74734,
          "minErrors": 40,
          "pass": false
        },
        {
          "id": "legacy:legacy.high_count",
          "both": 7200,
          "onlyTarget": 192,
          "onlyReference": 86550,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.inner_span",
          "both": 7056,
          "onlyTarget": 336,
          "onlyReference": 81144,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.max_frequency",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 84048,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.middle_sum",
          "both": 6264,
          "onlyTarget": 1128,
          "onlyReference": 76936,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.mirror_pairs",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 91608,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_count",
          "both": 7200,
          "onlyTarget": 192,
          "onlyReference": 86550,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.odd_position_sum",
          "both": 6724,
          "onlyTarget": 668,
          "onlyReference": 76476,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__consecutive_pairs",
          "both": 6728,
          "onlyTarget": 664,
          "onlyReference": 84389,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__first",
          "both": 6795,
          "onlyTarget": 597,
          "onlyReference": 85306,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__last",
          "both": 6768,
          "onlyTarget": 624,
          "onlyReference": 85238,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__lower_half_count",
          "both": 6220,
          "onlyTarget": 1172,
          "onlyReference": 78315,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__max_gap",
          "both": 6543,
          "onlyTarget": 849,
          "onlyReference": 81883,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__min_gap",
          "both": 7255,
          "onlyTarget": 137,
          "onlyReference": 91049,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__odd_count",
          "both": 6191,
          "onlyTarget": 1201,
          "onlyReference": 78316,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__span",
          "both": 6192,
          "onlyTarget": 1200,
          "onlyReference": 78376,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick23_6__sum",
          "both": 5886,
          "onlyTarget": 1506,
          "onlyReference": 75273,
          "minErrors": 42,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__consecutive_pairs",
          "both": 7259,
          "onlyTarget": 133,
          "onlyReference": 90612,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__first",
          "both": 5942,
          "onlyTarget": 1450,
          "onlyReference": 75602,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__last",
          "both": 5873,
          "onlyTarget": 1519,
          "onlyReference": 75673,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__lower_half_count",
          "both": 6499,
          "onlyTarget": 893,
          "onlyReference": 82813,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__max_gap",
          "both": 5941,
          "onlyTarget": 1451,
          "onlyReference": 75163,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__min_gap",
          "both": 6755,
          "onlyTarget": 637,
          "onlyReference": 84563,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__odd_count",
          "both": 6607,
          "onlyTarget": 785,
          "onlyReference": 82684,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__span",
          "both": 5930,
          "onlyTarget": 1462,
          "onlyReference": 75999,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.pick41_4__sum",
          "both": 5913,
          "onlyTarget": 1479,
          "onlyReference": 75361,
          "minErrors": 42,
          "pass": false
        },
        {
          "id": "legacy:legacy.span",
          "both": 7280,
          "onlyTarget": 112,
          "onlyReference": 87010,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.sum",
          "both": 6584,
          "onlyTarget": 808,
          "onlyReference": 76840,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.tail_sum",
          "both": 5266,
          "onlyTarget": 2126,
          "onlyReference": 74734,
          "minErrors": 39,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__first_last_same",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 92608,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__longest_run",
          "both": 6835,
          "onlyTarget": 557,
          "onlyReference": 85304,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__one_count",
          "both": 6527,
          "onlyTarget": 865,
          "onlyReference": 82109,
          "minErrors": 42,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__same_adjacent",
          "both": 6687,
          "onlyTarget": 705,
          "onlyReference": 83958,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__switch_count",
          "both": 6687,
          "onlyTarget": 705,
          "onlyReference": 83958,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_count",
          "both": 6524,
          "onlyTarget": 868,
          "onlyReference": 82201,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__three_first_half",
          "both": 7028,
          "onlyTarget": 364,
          "onlyReference": 88561,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__weighted_sum",
          "both": 6295,
          "onlyTarget": 1097,
          "onlyReference": 78982,
          "minErrors": 43,
          "pass": false
        },
        {
          "id": "legacy:legacy.ternary11__zero_count",
          "both": 6535,
          "onlyTarget": 857,
          "onlyReference": 82075,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:legacy.unique_count",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 91248,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic",
          "both": 7384,
          "onlyTarget": 8,
          "onlyReference": 92516,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_exact_period2",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 92508,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_low_delta_diversity",
          "both": 6822,
          "onlyTarget": 570,
          "onlyReference": 86778,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_near_period2",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 89808,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
          "both": 7384,
          "onlyTarget": 8,
          "onlyReference": 92516,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
          "both": 890,
          "onlyTarget": 6502,
          "onlyReference": 9110,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
          "both": 940,
          "onlyTarget": 6452,
          "onlyReference": 9060,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
          "both": 880,
          "onlyTarget": 6512,
          "onlyReference": 9120,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_001",
          "both": 0,
          "onlyTarget": 7392,
          "onlyReference": 4050,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_002",
          "both": 4192,
          "onlyTarget": 3200,
          "onlyReference": 33248,
          "minErrors": 23,
          "pass": false
        },
        {
          "id": "V410_003",
          "both": 2250,
          "onlyTarget": 5142,
          "onlyReference": 17290,
          "minErrors": 2,
          "pass": false
        },
        {
          "id": "V410_004",
          "both": 0,
          "onlyTarget": 7392,
          "onlyReference": 7560,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_005",
          "both": 2016,
          "onlyTarget": 5376,
          "onlyReference": 15264,
          "minErrors": 14,
          "pass": false
        },
        {
          "id": "V410_006",
          "both": 2782,
          "onlyTarget": 4610,
          "onlyReference": 42490,
          "minErrors": 17,
          "pass": false
        },
        {
          "id": "V410_007",
          "both": 46,
          "onlyTarget": 7346,
          "onlyReference": 714,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_008",
          "both": 2330,
          "onlyTarget": 5062,
          "onlyReference": 26470,
          "minErrors": 12,
          "pass": false
        },
        {
          "id": "V410_009",
          "both": 977,
          "onlyTarget": 6415,
          "onlyReference": 13322,
          "minErrors": 3,
          "pass": false
        },
        {
          "id": "V410_010",
          "both": 398,
          "onlyTarget": 6994,
          "onlyReference": 5362,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_011",
          "both": 40,
          "onlyTarget": 7352,
          "onlyReference": 840,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_012",
          "both": 16,
          "onlyTarget": 7376,
          "onlyReference": 624,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "nine.step_ge7",
          "both": 5546,
          "onlyTarget": 1846,
          "onlyReference": 57402,
          "minErrors": 42,
          "pass": false
        },
        {
          "id": "nine.all_012_same",
          "both": 7376,
          "onlyTarget": 16,
          "onlyReference": 91114,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "nine.zero_road_absent",
          "both": 7056,
          "onlyTarget": 336,
          "onlyReference": 85168,
          "minErrors": 40,
          "pass": false
        },
        {
          "id": "nine.all_odd_or_even",
          "both": 7200,
          "onlyTarget": 192,
          "onlyReference": 86550,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "nine.sum_tail_and_low_span",
          "both": 7392,
          "onlyTarget": 0,
          "onlyReference": 92198,
          "minErrors": 44,
          "pass": false
        },
        {
          "id": "V410_014",
          "both": 48,
          "onlyTarget": 7344,
          "onlyReference": 784,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_016",
          "both": 26,
          "onlyTarget": 7366,
          "onlyReference": 422,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_018",
          "both": 21,
          "onlyTarget": 7371,
          "onlyReference": 99,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_020",
          "both": 13,
          "onlyTarget": 7379,
          "onlyReference": 273,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_021",
          "both": 8,
          "onlyTarget": 7384,
          "onlyReference": 118,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_022",
          "both": 4,
          "onlyTarget": 7388,
          "onlyReference": 117,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_024",
          "both": 13,
          "onlyTarget": 7379,
          "onlyReference": 55,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_026",
          "both": 7,
          "onlyTarget": 7385,
          "onlyReference": 748,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_037",
          "both": 41,
          "onlyTarget": 7351,
          "onlyReference": 509,
          "minErrors": 0,
          "pass": false
        },
        {
          "id": "V410_038",
          "both": 21,
          "onlyTarget": 7371,
          "onlyReference": 201,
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
