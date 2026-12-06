# V4.1 融合计数与残差优先筛查：冻结对照裁决（2026-12-06）

INTERNAL/AI_AUTHORED；PL5-R1/R2；唯一任务：关闭辅助筛查成本对照缺口，复用已冻结的95个参考配置、11个余数过滤算子及100项上限。原始目标为可解释过滤算法库、独立结构贡献、组合优化与可重复性。复用上一轮校准及2026-12-05承接索引；最早完整立项原文仍缺，未重新宣称找回。当前明确授权为准。

## 可复核证据

源提交 `036e1c19e5a8c2c1926e848f17bf80ee2abd46ae`；[专项CI](https://github.com/meilin2026dh/pl5/actions/runs/47604693451)；Ubuntu job 145940538309，Windows job 145940538089。源提交8项PR和1项push工作流全部成功。命令：`node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`。本轮读取两平台实际日志并解析原始JSON；未本地重跑完整仓库。两平台确定性字段逐项相同；三次计时原值附后。

| 平台 | 首次融合 ms | 首次残差 ms | 复用全扫 ms | 复用残差 ms | 复用扫描耗时比 |
|---|---:|---:|---:|---:|---:|
| Ubuntu | 508.272 | 310.943 | 55.308 | 5.755 | 9.61 |
| Windows | 585.977 | 536.673 | 89.508 | 7.009 | 12.77 |

全域100000项，99495个等价类，其中422个非单点类、927个成员；1045对中149对条件差异为零、896对超限、0对合格。四方法判定一致，精确计数方法摘要一致。小域16384例、8640个合格组合实例通过独立真值表核验。

首次融合逻辑读取9500000次；首次残差9846567次，增加3.65%。复用全扫9500000次；复用残差346567次，减少96.35%。虽然两平台本次首次残差耗时中位数更低，但逻辑读取更多，不能外推一般优势；计时含分区构建但不含新进程启动，预建缓存同时驻留，三次样本仅描述性。复用对照只针对全量扫描，不代表最优位图、计数缓存或不同算子族；不比较RSS、并发或长期摊销。固定族无合格组合，早停节省受其分布影响。保留全部负结果。无新增历史回溯覆盖证据，不改变准入门槛，不晋级规则，研究95/默认87。

## 初心符合性审查与交付

符合（辅助路线到此收敛）。实际增量：完成强对照缺口，确认固定场景复用分区筛查可降低逻辑读取量，首次构建不具读取数优势。内部自审，V3（小域独立真值表及冻结域方法一致性）、N0（不主张数学原创）、E3（双环境内部静态验证，非独立外部数据）。沿用先前跨讨论区核验，未新做穷尽查重。R1/R2部分推进，R3/R4未测，R5保持。PR11/13仍草稿，PR工作流5/5与10/10成功；Issue12开放；main c0e38040ec5f389d6444e64b90e7adc42adfca62未改。历史失败谱系沿用既有台账。未新增工作流、未合并。新台账提交CI需另核验。

下一轮唯一任务：回到新数学过滤算子发现，在冻结既有参考配置的非单点等价类上预筛一种尚未经验证的数学结构族，要求正条件布尔差异、双侧边际、非空且至多100，独立实现复核；无合格则保留负结果，不扩展本性能支线。

## 原始证据（来自源提交双平台实际日志）

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "date": "2026-12-06",
  "sourceSha": "036e1c19e5a8c2c1926e848f17bf80ee2abd46ae",
  "parentLedger": "7c7a8e8e3717777e0d50e5ead9937f7850ed0e36",
  "workflowRun": 47604693451,
  "sourceCI": {
    "pullRequestSuccess": 8,
    "pushSuccess": 1
  },
  "raw": [
    {
      "job_id": 145940538309,
      "platform": "Ubuntu",
      "classification": "INTERNAL/AI_AUTHORED",
      "task": "fused residual cold warm comparison",
      "toy": {
        "cases": 16384,
        "eligible": 8640
      },
      "summary": {
        "atoms": 99495,
        "residualAtoms": 422,
        "residualMembers": 927,
        "qualified": 0,
        "positive": 896,
        "capped": 896
      },
      "semanticSha256": "7ad78d67969b4a0555f61539b439023e94878db3e8fec36ab840e9ee05ba40d5",
      "exactCensusSha256": "ac873712769947086ed6aafa4e65b6ce6b3dd4de79506a7aaccee7283111ce7f",
      "readLedger": {
        "coldFused": [
          9500000,
          0
        ],
        "coldResidual": [
          9500000,
          346567
        ],
        "warmFull": [
          0,
          9500000
        ],
        "warmResidual": [
          0,
          346567
        ]
      },
      "cacheBuildReads": 9500000,
      "cacheMs": 336.74663200000214,
      "samples": {
        "coldFused": [
          566.7351370000033,
          390.79719899999327,
          508.27212800000416
        ],
        "coldResidual": [
          319.5274669999999,
          310.94253700000263,
          285.9248740000039
        ],
        "warmFull": [
          53.71154799999931,
          55.30815900000016,
          56.096048999999766
        ],
        "warmResidual": [
          5.134484999995038,
          6.139092000004894,
          5.755313000001479
        ]
      },
      "scope": "static development; no timing gate; no registration"
    },
    {
      "job_id": 145940538089,
      "platform": "Windows",
      "classification": "INTERNAL/AI_AUTHORED",
      "task": "fused residual cold warm comparison",
      "toy": {
        "cases": 16384,
        "eligible": 8640
      },
      "summary": {
        "atoms": 99495,
        "residualAtoms": 422,
        "residualMembers": 927,
        "qualified": 0,
        "positive": 896,
        "capped": 896
      },
      "semanticSha256": "7ad78d67969b4a0555f61539b439023e94878db3e8fec36ab840e9ee05ba40d5",
      "exactCensusSha256": "ac873712769947086ed6aafa4e65b6ce6b3dd4de79506a7aaccee7283111ce7f",
      "readLedger": {
        "coldFused": [
          9500000,
          0
        ],
        "coldResidual": [
          9500000,
          346567
        ],
        "warmFull": [
          0,
          9500000
        ],
        "warmResidual": [
          0,
          346567
        ]
      },
      "cacheBuildReads": 9500000,
      "cacheMs": 519.4812999999995,
      "samples": {
        "coldFused": [
          842.0189000000028,
          584.756899999993,
          585.9766000000018
        ],
        "coldResidual": [
          521.7058000000034,
          536.6733999999997,
          715.6208999999944
        ],
        "warmFull": [
          88.04649999999674,
          89.5080999999991,
          90.97400000000198
        ],
        "warmResidual": [
          6.9856999999974505,
          7.247699999999895,
          7.009299999997893
        ]
      },
      "scope": "static development; no timing gate; no registration"
    }
  ],
  "mediansMs": [
    {
      "platform": "Ubuntu",
      "coldFused": 508.27212800000416,
      "coldResidual": 310.94253700000263,
      "warmFull": 55.30815900000016,
      "warmResidual": 5.755313000001479,
      "coldRatio": 1.6346175499301334,
      "warmRatio": 9.60993068491426
    },
    {
      "platform": "Windows",
      "coldFused": 585.9766000000018,
      "coldResidual": 536.6733999999997,
      "warmFull": 89.5080999999991,
      "warmResidual": 7.009299999997893,
      "coldRatio": 1.0918681641385657,
      "warmRatio": 12.76990569672093
    }
  ],
  "readReduction": {
    "coldResidualExtra": 0.03648073684210526,
    "warmResidualSavings": 0.9635192631578947
  },
  "scope": "Frozen static development comparator only. No new rule registration, historical coverage or general performance claim."
}
```
