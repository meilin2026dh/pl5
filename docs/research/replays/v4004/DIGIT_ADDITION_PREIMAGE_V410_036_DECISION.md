# V410_036 冻结准入裁决 / 2026-12-06
INTERNAL/AI_AUTHORED · PL5-R1/R2 · 唯一任务：完成036条件独立贡献与跨平台验收，保留负结果。

## 开工基线与验收
原始使命为可解释过滤算法库、候选集压缩、组合优化与可重复性。沿用2026-12-01校准与2026-12-05承接索引，2026-11-02 README_V27 与2026-11-22 V3719/V3728验收记录为阶段性旁证（B），最新明确授权为A；最早完整立项原文仍缺。跨区检索未发现036独有等价实现或指纹，非穷尽；复用既有成果，不重复入库。冻结门槛：存在正向交集1..100、双侧边际排除量均正、条件最小布尔差异正；无精确别名或补集。失败不晋级，不改门槛。源提交 2680c58e01aee97ae3cdba597c6a6fd2b9712ef7，其父01517096bb046462269de47aae4649f8b69198b2。前序034拒绝裁决0ebd874b68c0c038197d33224f1bfab9c5715fdf；035拒绝裁决72fdda3faed6db5e0875a8e3708c9d0526a996bb及三规则补充809c79da70ba10bf30725ff149373ab3cf24c88c不变。

## 实际证据
复现命令：`node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`。
专项 [CI 47583509690](https://github.com/meilin2026dh/pl5/actions/runs/47583509690) Ubuntu job 145873138906、Windows job 145873139303均成功；本轮从两个job日志解析唯一036 JSON，逐字段相同，另行执行95个不同参考ID、四格守恒、目标规模守恒、10个合格交集与条件表一致性检查；未在本地重跑全仓。源提交8个PR事件和1个push事件工作流成功（PR 47583509690/47583509651/47583509768/47583509717/47583509756/47583509648/47583509698/47583509670；push 47583506319）。
本轮裁决：**拒绝晋级**。K=9747，静态压缩率90.253%；全域参考签名99495个，74个被036拆分，最小全域差异75。10个严格双侧交集规模8至91，条件差异均为0，不能凭规模宣称独立组合贡献。无别名/补集；与024交集为空。研究95/默认87不变。没有历史回溯覆盖、历史误删率或执行耗时新增证据。全域差异与条件差异不能混用；任意布尔表达存在不等于低代价表达，未评估表达复杂度。冻结门槛只裁决该准入范围，不推断所有组合无增量。

## 初心符合性审查 / STATE
符合。R1/R2部分推进：得到经双平台复现的准入负结果，避免重复或低增量过滤规则；R3/R4未测，R5配置不变。V3有限域独立实现与对抗核验，N1（沿用源提交经典数位和原像文献比对），E1静态及跨环境复现，不主张数学原创。五职能为内部自审：原像范围、边界控制、语义差异、跨环境复现与交付门槛；无外部评阅。历史失败谱系保留。主分支c0e38040ec5f389d6444e64b90e7adc42adfca62；PR11 b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 (5/5)、PR13 53425be6a80533c219f097e023209776b3330f24 (10/10) 均草稿，Issue12开放。仅本隔离分支新增裁决台账，不改数据、默认配置或main。新台账提交CI须另核验。
下一轮唯一任务：基于固定95参考签名的非单点等价类，设计并检验一种面向条件独立贡献的结构化新算子发现方法；先冻结单一候选生成协议与资源，比较既有先全域后条件筛查路线的检验代价，不降低原准入门槛、不反复筛查036、不以候选数量代替贡献。

## 双平台一致的完整036记录
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "candidate": "V410_036",
  "rule": "exactly two decimal digit-addition preimages",
  "K": 9747,
  "histogram": [
    9785,
    80468,
    9747
  ],
  "memberChecks": 100000,
  "inverseChecks": 499880,
  "controls": 14,
  "maskSha256": "87499fa2ba9e065bd01faee306d24b09853021883a8b4a6380c978eec9813fd7",
  "expanded": {
    "referenceCount": 95,
    "atoms": 99495,
    "splitAtoms": 74,
    "minErrors": 75,
    "aliases": [],
    "complements": [],
    "conflicts": [
      "V410_024"
    ],
    "nonemptyAtMost100": [
      {
        "id": "V410_007",
        "K": 70,
        "targetMarginal": 690,
        "referenceMarginal": 9677
      },
      {
        "id": "V410_011",
        "K": 48,
        "targetMarginal": 832,
        "referenceMarginal": 9699
      },
      {
        "id": "V410_012",
        "K": 74,
        "targetMarginal": 566,
        "referenceMarginal": 9673
      },
      {
        "id": "V410_014",
        "K": 63,
        "targetMarginal": 769,
        "referenceMarginal": 9684
      },
      {
        "id": "V410_016",
        "K": 63,
        "targetMarginal": 385,
        "referenceMarginal": 9684
      },
      {
        "id": "V410_018",
        "K": 13,
        "targetMarginal": 107,
        "referenceMarginal": 9734
      },
      {
        "id": "V410_020",
        "K": 64,
        "targetMarginal": 222,
        "referenceMarginal": 9683
      },
      {
        "id": "V410_021",
        "K": 29,
        "targetMarginal": 97,
        "referenceMarginal": 9718
      },
      {
        "id": "V410_022",
        "K": 8,
        "targetMarginal": 113,
        "referenceMarginal": 9739
      },
      {
        "id": "V410_026",
        "K": 91,
        "targetMarginal": 664,
        "referenceMarginal": 9656
      }
    ],
    "pairs": [
      {
        "id": "reference:mod2_zero",
        "both": 4869,
        "onlyTarget": 4878,
        "onlyReference": 45131,
        "neither": 45122
      },
      {
        "id": "reference:mod3_zero",
        "both": 3249,
        "onlyTarget": 6498,
        "onlyReference": 30085,
        "neither": 60168
      },
      {
        "id": "reference:mod5_zero",
        "both": 1950,
        "onlyTarget": 7797,
        "onlyReference": 18050,
        "neither": 72203
      },
      {
        "id": "reference:mod7_zero",
        "both": 1387,
        "onlyTarget": 8360,
        "onlyReference": 12899,
        "neither": 77354
      },
      {
        "id": "reference:mod11_zero",
        "both": 883,
        "onlyTarget": 8864,
        "onlyReference": 8208,
        "neither": 82045
      },
      {
        "id": "reference:mod13_zero",
        "both": 733,
        "onlyTarget": 9014,
        "onlyReference": 6960,
        "neither": 83293
      },
      {
        "id": "reference:omega_ge3",
        "both": 5512,
        "onlyTarget": 4235,
        "onlyReference": 51028,
        "neither": 39225
      },
      {
        "id": "reference:bigomega_ge3",
        "both": 6621,
        "onlyTarget": 3126,
        "onlyReference": 60407,
        "neither": 29846
      },
      {
        "id": "reference:squarefree_one",
        "both": 5766,
        "onlyTarget": 3981,
        "onlyReference": 55028,
        "neither": 35225
      },
      {
        "id": "reference:spectral_C1_gt_C2",
        "both": 4775,
        "onlyTarget": 4972,
        "onlyReference": 44555,
        "neither": 45698
      },
      {
        "id": "reference:det_H_gt_0",
        "both": 1349,
        "onlyTarget": 8398,
        "onlyReference": 13704,
        "neither": 76549
      },
      {
        "id": "reference:F3_squarefactor",
        "both": 3453,
        "onlyTarget": 6294,
        "onlyReference": 31035,
        "neither": 59218
      },
      {
        "id": "legacy:legacy.adjacent_consecutive",
        "both": 9569,
        "onlyTarget": 178,
        "onlyReference": 88293,
        "neither": 1960
      },
      {
        "id": "legacy:legacy.adjacent_down",
        "both": 9670,
        "onlyTarget": 77,
        "onlyReference": 88076,
        "neither": 2177
      },
      {
        "id": "legacy:legacy.adjacent_equal",
        "both": 9273,
        "onlyTarget": 474,
        "onlyReference": 85497,
        "neither": 4756
      },
      {
        "id": "legacy:legacy.adjacent_up",
        "both": 9403,
        "onlyTarget": 344,
        "onlyReference": 88343,
        "neither": 1910
      },
      {
        "id": "legacy:legacy.digit_1",
        "both": 7816,
        "onlyTarget": 1931,
        "onlyReference": 72184,
        "neither": 18069
      },
      {
        "id": "legacy:legacy.digit_2",
        "both": 7760,
        "onlyTarget": 1987,
        "onlyReference": 72240,
        "neither": 18013
      },
      {
        "id": "legacy:legacy.digit_3",
        "both": 7200,
        "onlyTarget": 2547,
        "onlyReference": 72800,
        "neither": 17453
      },
      {
        "id": "legacy:legacy.digit_4",
        "both": 9332,
        "onlyTarget": 415,
        "onlyReference": 70668,
        "neither": 19585
      },
      {
        "id": "legacy:legacy.digit_5",
        "both": 7797,
        "onlyTarget": 1950,
        "onlyReference": 72203,
        "neither": 18050
      },
      {
        "id": "legacy:legacy.even_position_sum",
        "both": 7273,
        "onlyTarget": 2474,
        "onlyReference": 72727,
        "neither": 17526
      },
      {
        "id": "legacy:legacy.first_last_gap",
        "both": 8184,
        "onlyTarget": 1563,
        "onlyReference": 75816,
        "neither": 14437
      },
      {
        "id": "legacy:legacy.head_sum",
        "both": 7802,
        "onlyTarget": 1945,
        "onlyReference": 72198,
        "neither": 18055
      },
      {
        "id": "legacy:legacy.high_count",
        "both": 9111,
        "onlyTarget": 636,
        "onlyReference": 84639,
        "neither": 5614
      },
      {
        "id": "legacy:legacy.inner_span",
        "both": 8807,
        "onlyTarget": 940,
        "onlyReference": 79393,
        "neither": 10860
      },
      {
        "id": "legacy:legacy.max_frequency",
        "both": 8902,
        "onlyTarget": 845,
        "onlyReference": 82538,
        "neither": 7715
      },
      {
        "id": "legacy:legacy.middle_sum",
        "both": 7589,
        "onlyTarget": 2158,
        "onlyReference": 75611,
        "neither": 14642
      },
      {
        "id": "legacy:legacy.mirror_pairs",
        "both": 9648,
        "onlyTarget": 99,
        "onlyReference": 89352,
        "neither": 901
      },
      {
        "id": "legacy:legacy.odd_count",
        "both": 8643,
        "onlyTarget": 1104,
        "onlyReference": 85107,
        "neither": 5146
      },
      {
        "id": "legacy:legacy.odd_position_sum",
        "both": 8034,
        "onlyTarget": 1713,
        "onlyReference": 75166,
        "neither": 15087
      },
      {
        "id": "legacy:legacy.pick23_6__consecutive_pairs",
        "both": 8902,
        "onlyTarget": 845,
        "onlyReference": 82215,
        "neither": 8038
      },
      {
        "id": "legacy:legacy.pick23_6__first",
        "both": 8986,
        "onlyTarget": 761,
        "onlyReference": 83115,
        "neither": 7138
      },
      {
        "id": "legacy:legacy.pick23_6__last",
        "both": 8948,
        "onlyTarget": 799,
        "onlyReference": 83058,
        "neither": 7195
      },
      {
        "id": "legacy:legacy.pick23_6__lower_half_count",
        "both": 8264,
        "onlyTarget": 1483,
        "onlyReference": 76271,
        "neither": 13982
      },
      {
        "id": "legacy:legacy.pick23_6__max_gap",
        "both": 8618,
        "onlyTarget": 1129,
        "onlyReference": 79808,
        "neither": 10445
      },
      {
        "id": "legacy:legacy.pick23_6__min_gap",
        "both": 9581,
        "onlyTarget": 166,
        "onlyReference": 88723,
        "neither": 1530
      },
      {
        "id": "legacy:legacy.pick23_6__odd_count",
        "both": 8195,
        "onlyTarget": 1552,
        "onlyReference": 76312,
        "neither": 13941
      },
      {
        "id": "legacy:legacy.pick23_6__span",
        "both": 8247,
        "onlyTarget": 1500,
        "onlyReference": 76321,
        "neither": 13932
      },
      {
        "id": "legacy:legacy.pick23_6__sum",
        "both": 7924,
        "onlyTarget": 1823,
        "onlyReference": 73235,
        "neither": 17018
      },
      {
        "id": "legacy:legacy.pick41_4__consecutive_pairs",
        "both": 9537,
        "onlyTarget": 210,
        "onlyReference": 88334,
        "neither": 1919
      },
      {
        "id": "legacy:legacy.pick41_4__first",
        "both": 7973,
        "onlyTarget": 1774,
        "onlyReference": 73571,
        "neither": 16682
      },
      {
        "id": "legacy:legacy.pick41_4__last",
        "both": 7946,
        "onlyTarget": 1801,
        "onlyReference": 73600,
        "neither": 16653
      },
      {
        "id": "legacy:legacy.pick41_4__lower_half_count",
        "both": 8715,
        "onlyTarget": 1032,
        "onlyReference": 80597,
        "neither": 9656
      },
      {
        "id": "legacy:legacy.pick41_4__max_gap",
        "both": 7878,
        "onlyTarget": 1869,
        "onlyReference": 73226,
        "neither": 17027
      },
      {
        "id": "legacy:legacy.pick41_4__min_gap",
        "both": 8904,
        "onlyTarget": 843,
        "onlyReference": 82414,
        "neither": 7839
      },
      {
        "id": "legacy:legacy.pick41_4__odd_count",
        "both": 8692,
        "onlyTarget": 1055,
        "onlyReference": 80599,
        "neither": 9654
      },
      {
        "id": "legacy:legacy.pick41_4__span",
        "both": 8018,
        "onlyTarget": 1729,
        "onlyReference": 73911,
        "neither": 16342
      },
      {
        "id": "legacy:legacy.pick41_4__sum",
        "both": 8010,
        "onlyTarget": 1737,
        "onlyReference": 73264,
        "neither": 16989
      },
      {
        "id": "legacy:legacy.span",
        "both": 9245,
        "onlyTarget": 502,
        "onlyReference": 85045,
        "neither": 5208
      },
      {
        "id": "legacy:legacy.sum",
        "both": 7762,
        "onlyTarget": 1985,
        "onlyReference": 75662,
        "neither": 14591
      },
      {
        "id": "legacy:legacy.tail_sum",
        "both": 7853,
        "onlyTarget": 1894,
        "onlyReference": 72147,
        "neither": 18106
      },
      {
        "id": "legacy:legacy.ternary11__first_last_same",
        "both": 9747,
        "onlyTarget": 0,
        "onlyReference": 90253,
        "neither": 0
      },
      {
        "id": "legacy:legacy.ternary11__longest_run",
        "both": 8991,
        "onlyTarget": 756,
        "onlyReference": 83148,
        "neither": 7105
      },
      {
        "id": "legacy:legacy.ternary11__one_count",
        "both": 8647,
        "onlyTarget": 1100,
        "onlyReference": 79989,
        "neither": 10264
      },
      {
        "id": "legacy:legacy.ternary11__same_adjacent",
        "both": 8849,
        "onlyTarget": 898,
        "onlyReference": 81796,
        "neither": 8457
      },
      {
        "id": "legacy:legacy.ternary11__switch_count",
        "both": 8849,
        "onlyTarget": 898,
        "onlyReference": 81796,
        "neither": 8457
      },
      {
        "id": "legacy:legacy.ternary11__three_count",
        "both": 8650,
        "onlyTarget": 1097,
        "onlyReference": 80075,
        "neither": 10178
      },
      {
        "id": "legacy:legacy.ternary11__three_first_half",
        "both": 9304,
        "onlyTarget": 443,
        "onlyReference": 86285,
        "neither": 3968
      },
      {
        "id": "legacy:legacy.ternary11__weighted_sum",
        "both": 8302,
        "onlyTarget": 1445,
        "onlyReference": 76975,
        "neither": 13278
      },
      {
        "id": "legacy:legacy.ternary11__zero_count",
        "both": 8632,
        "onlyTarget": 1115,
        "onlyReference": 79978,
        "neither": 10275
      },
      {
        "id": "legacy:legacy.unique_count",
        "both": 9552,
        "onlyTarget": 195,
        "onlyReference": 89088,
        "neither": 1165
      },
      {
        "id": "legacy:dsc.exclude_mod10_arithmetic",
        "both": 9738,
        "onlyTarget": 9,
        "onlyReference": 90162,
        "neither": 91
      },
      {
        "id": "legacy:dsc.exclude_exact_period2",
        "both": 9738,
        "onlyTarget": 9,
        "onlyReference": 90162,
        "neither": 91
      },
      {
        "id": "legacy:dsc.exclude_low_delta_diversity",
        "both": 9132,
        "onlyTarget": 615,
        "onlyReference": 84468,
        "neither": 5785
      },
      {
        "id": "legacy:dsc.exclude_near_period2",
        "both": 9463,
        "onlyTarget": 284,
        "onlyReference": 87737,
        "neither": 2516
      },
      {
        "id": "legacy:dsc.exclude_mod10_arithmetic_duplicate",
        "both": 9738,
        "onlyTarget": 9,
        "onlyReference": 90162,
        "neither": 91
      },
      {
        "id": "legacy:modular_recurrence.recurrence_d2_eq_d0_plus_d1_mod10",
        "both": 954,
        "onlyTarget": 8793,
        "onlyReference": 9046,
        "neither": 81207
      },
      {
        "id": "legacy:modular_recurrence.recurrence_d3_eq_d1_plus_d2_mod10",
        "both": 960,
        "onlyTarget": 8787,
        "onlyReference": 9040,
        "neither": 81213
      },
      {
        "id": "legacy:modular_recurrence.recurrence_d4_eq_d2_plus_d3_mod10",
        "both": 963,
        "onlyTarget": 8784,
        "onlyReference": 9037,
        "neither": 81216
      },
      {
        "id": "V410_001",
        "both": 459,
        "onlyTarget": 9288,
        "onlyReference": 3591,
        "neither": 86662
      },
      {
        "id": "V410_002",
        "both": 4113,
        "onlyTarget": 5634,
        "onlyReference": 33327,
        "neither": 56926
      },
      {
        "id": "V410_003",
        "both": 1994,
        "onlyTarget": 7753,
        "onlyReference": 17546,
        "neither": 72707
      },
      {
        "id": "V410_004",
        "both": 731,
        "onlyTarget": 9016,
        "onlyReference": 6829,
        "neither": 83424
      },
      {
        "id": "V410_005",
        "both": 2017,
        "onlyTarget": 7730,
        "onlyReference": 15263,
        "neither": 74990
      },
      {
        "id": "V410_006",
        "both": 4490,
        "onlyTarget": 5257,
        "onlyReference": 40782,
        "neither": 49471
      },
      {
        "id": "V410_007",
        "both": 70,
        "onlyTarget": 9677,
        "onlyReference": 690,
        "neither": 89563
      },
      {
        "id": "V410_008",
        "both": 3253,
        "onlyTarget": 6494,
        "onlyReference": 25547,
        "neither": 64706
      },
      {
        "id": "V410_009",
        "both": 1362,
        "onlyTarget": 8385,
        "onlyReference": 12937,
        "neither": 77316
      },
      {
        "id": "V410_010",
        "both": 544,
        "onlyTarget": 9203,
        "onlyReference": 5216,
        "neither": 85037
      },
      {
        "id": "V410_011",
        "both": 48,
        "onlyTarget": 9699,
        "onlyReference": 832,
        "neither": 89421
      },
      {
        "id": "V410_012",
        "both": 74,
        "onlyTarget": 9673,
        "onlyReference": 566,
        "neither": 89687
      },
      {
        "id": "nine.step_ge7",
        "both": 5988,
        "onlyTarget": 3759,
        "onlyReference": 56960,
        "neither": 33293
      },
      {
        "id": "nine.all_012_same",
        "both": 9614,
        "onlyTarget": 133,
        "onlyReference": 88876,
        "neither": 1377
      },
      {
        "id": "nine.zero_road_absent",
        "both": 8767,
        "onlyTarget": 980,
        "onlyReference": 83457,
        "neither": 6796
      },
      {
        "id": "nine.all_odd_or_even",
        "both": 8643,
        "onlyTarget": 1104,
        "onlyReference": 85107,
        "neither": 5146
      },
      {
        "id": "nine.sum_tail_and_low_span",
        "both": 9708,
        "onlyTarget": 39,
        "onlyReference": 89882,
        "neither": 371
      },
      {
        "id": "V410_014",
        "both": 63,
        "onlyTarget": 9684,
        "onlyReference": 769,
        "neither": 89484
      },
      {
        "id": "V410_016",
        "both": 63,
        "onlyTarget": 9684,
        "onlyReference": 385,
        "neither": 89868
      },
      {
        "id": "V410_018",
        "both": 13,
        "onlyTarget": 9734,
        "onlyReference": 107,
        "neither": 90146
      },
      {
        "id": "V410_020",
        "both": 64,
        "onlyTarget": 9683,
        "onlyReference": 222,
        "neither": 90031
      },
      {
        "id": "V410_021",
        "both": 29,
        "onlyTarget": 9718,
        "onlyReference": 97,
        "neither": 90156
      },
      {
        "id": "V410_022",
        "both": 8,
        "onlyTarget": 9739,
        "onlyReference": 113,
        "neither": 90140
      },
      {
        "id": "V410_024",
        "both": 0,
        "onlyTarget": 9747,
        "onlyReference": 68,
        "neither": 90185
      },
      {
        "id": "V410_026",
        "both": 91,
        "onlyTarget": 9656,
        "onlyReference": 664,
        "neither": 89589
      }
    ]
  },
  "conditional": {
    "domain": 100000,
    "referenceCount": 95,
    "targetMinErrors": 75,
    "qualified": 10,
    "strictNew": 0,
    "exactlyExpressible": 10,
    "qualifying": [
      {
        "id": "V410_007",
        "both": 70,
        "onlyTarget": 9677,
        "onlyReference": 690,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_011",
        "both": 48,
        "onlyTarget": 9699,
        "onlyReference": 832,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_012",
        "both": 74,
        "onlyTarget": 9673,
        "onlyReference": 566,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_014",
        "both": 63,
        "onlyTarget": 9684,
        "onlyReference": 769,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_016",
        "both": 63,
        "onlyTarget": 9684,
        "onlyReference": 385,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_018",
        "both": 13,
        "onlyTarget": 9734,
        "onlyReference": 107,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_020",
        "both": 64,
        "onlyTarget": 9683,
        "onlyReference": 222,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_021",
        "both": 29,
        "onlyTarget": 9718,
        "onlyReference": 97,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_022",
        "both": 8,
        "onlyTarget": 9739,
        "onlyReference": 113,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      },
      {
        "id": "V410_026",
        "both": 91,
        "onlyTarget": 9656,
        "onlyReference": 664,
        "minErrors": 0,
        "splitAtoms": 0,
        "witness": null
      }
    ]
  },
  "replacement": null,
  "earlyReject": "zero_conditional_difference",
  "staticGate": false,
  "decision": "research-only pending cross-platform evidence"
}
```
