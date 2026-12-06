# V4.1 固定三规则执行顺序代价审计

INTERNAL/AI_AUTHORED。唯一任务：对上一轮固定的20条规则、1140个三规则集合，比较输入顺序、全域排除量/单位代价排序、固定首规则后按条件排除量/单位代价排序、六种顺序的精确最小代价。对于纯逐项短路交集，顺序 i,j,k 的工作量为 N c_i + |A_i| c_j + |A_i∩A_j| c_k；后两项比较的相邻交换判据由直接相减得出。三组预设代价（参考/新规则）1/1、1/4、4/1是压力情景，不是测得的运行时间；不适用于恒长全位图AND内核，不计排序与计数预处理开销。不输出具体规则组合或候选集。4096组四元素小域，每组3个代价情景，通过直接逐元素短路实现核验全部六种顺序。全域局部20规则实际执行，集成及跨平台CI待验收。

汇总：
```json
[
  {
    "referenceCost": 1,
    "discoveryCost": 1,
    "triples": 1140,
    "inputWork": 162359916,
    "staticWork": 134599793,
    "conditionalWork": 134430866,
    "optimalWork": 134427052,
    "staticOptimal": 1036,
    "conditionalOptimal": 1138,
    "conditionalBetterThanStatic": 102
  },
  {
    "referenceCost": 1,
    "discoveryCost": 4,
    "triples": 1140,
    "inputWork": 244748556,
    "staticWork": 229506360,
    "conditionalWork": 228551750,
    "optimalWork": 228548022,
    "staticOptimal": 1021,
    "conditionalOptimal": 1139,
    "conditionalBetterThanStatic": 118
  },
  {
    "referenceCost": 4,
    "discoveryCost": 1,
    "triples": 1140,
    "inputWork": 567051024,
    "staticWork": 268541296,
    "conditionalWork": 268131570,
    "optimalWork": 268116658,
    "staticOptimal": 1071,
    "conditionalOptimal": 1139,
    "conditionalBetterThanStatic": 68
  }
]
```

分组冻结证据：
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "ruleCount": 20,
  "singleCounts": 20,
  "pairCounts": 190,
  "triples": 1140,
  "scenarios": [
    {
      "referenceCost": 1,
      "discoveryCost": 1,
      "groups": [
        {
          "discoveryRules": 0,
          "triples": 220,
          "inputWork": 31422396,
          "staticWork": 27031100,
          "conditionalWork": 26976120,
          "optimalWork": 26972392,
          "staticOptimal": 206,
          "conditionalOptimal": 219,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        },
        {
          "discoveryRules": 1,
          "triples": 528,
          "inputWork": 76493176,
          "staticWork": 62603867,
          "conditionalWork": 62582679,
          "optimalWork": 62582593,
          "staticOptimal": 498,
          "conditionalOptimal": 527,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 29
        },
        {
          "discoveryRules": 2,
          "triples": 336,
          "inputWork": 47589678,
          "staticWork": 38682794,
          "conditionalWork": 38609169,
          "optimalWork": 38609169,
          "staticOptimal": 289,
          "conditionalOptimal": 336,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 47
        },
        {
          "discoveryRules": 3,
          "triples": 56,
          "inputWork": 6854666,
          "staticWork": 6282032,
          "conditionalWork": 6262898,
          "optimalWork": 6262898,
          "staticOptimal": 43,
          "conditionalOptimal": 56,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        }
      ]
    },
    {
      "referenceCost": 1,
      "discoveryCost": 4,
      "groups": [
        {
          "discoveryRules": 0,
          "triples": 220,
          "inputWork": 31422396,
          "staticWork": 27031100,
          "conditionalWork": 26976120,
          "optimalWork": 26972392,
          "staticOptimal": 206,
          "conditionalOptimal": 219,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        },
        {
          "discoveryRules": 1,
          "triples": 528,
          "inputWork": 96348784,
          "staticWork": 90939496,
          "conditionalWork": 90116466,
          "optimalWork": 90116466,
          "staticOptimal": 437,
          "conditionalOptimal": 528,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 91
        },
        {
          "discoveryRules": 2,
          "triples": 336,
          "inputWork": 89558712,
          "staticWork": 86407636,
          "conditionalWork": 86407572,
          "optimalWork": 86407572,
          "staticOptimal": 335,
          "conditionalOptimal": 336,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 1
        },
        {
          "discoveryRules": 3,
          "triples": 56,
          "inputWork": 27418664,
          "staticWork": 25128128,
          "conditionalWork": 25051592,
          "optimalWork": 25051592,
          "staticOptimal": 43,
          "conditionalOptimal": 56,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        }
      ]
    },
    {
      "referenceCost": 4,
      "discoveryCost": 1,
      "groups": [
        {
          "discoveryRules": 0,
          "triples": 220,
          "inputWork": 125689584,
          "staticWork": 108124400,
          "conditionalWork": 107904480,
          "optimalWork": 107889568,
          "staticOptimal": 206,
          "conditionalOptimal": 219,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        },
        {
          "discoveryRules": 1,
          "triples": 528,
          "inputWork": 286117096,
          "staticWork": 109037892,
          "conditionalWork": 108980096,
          "optimalWork": 108980096,
          "staticOptimal": 506,
          "conditionalOptimal": 528,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 22
        },
        {
          "discoveryRules": 2,
          "triples": 336,
          "inputWork": 148389678,
          "staticWork": 45096972,
          "conditionalWork": 44984096,
          "optimalWork": 44984096,
          "staticOptimal": 316,
          "conditionalOptimal": 336,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 20
        },
        {
          "discoveryRules": 3,
          "triples": 56,
          "inputWork": 6854666,
          "staticWork": 6282032,
          "conditionalWork": 6262898,
          "optimalWork": 6262898,
          "staticOptimal": 43,
          "conditionalOptimal": 56,
          "conditionalWorseThanStatic": 0,
          "conditionalBetterThanStatic": 13
        }
      ]
    }
  ]
}
```

复现：node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs。上一SHA 5b7f0b74b667fe809de4e79d3bfee1162f1517de 四项CI成功；本轮沿用五分钟专项时限。未读取或修改历史数据，不主张历史回溯覆盖改善，不晋级规则，不修改main。

## 初心符合性审查
原始目标为不断增长的可解释过滤算法库与组合优化；README、数学过滤定义、最新授权及上一轮台账已核查，最早立项原件未取得。实质增量是规则顺序的可重复代价模型及基线对照，经典相邻交换与有限枚举，不主张数学原创性或跨项目成果。偏离判断符合。纠偏：模型工作量不等于实测时间，也不以减少工作量证明过滤质量；下一轮唯一任务回归新数学结构发现或验证已有候选的实际算法封装价值，避免连续扩张辅助指标。
