# 固定三规则预算组合搜索对照 V4.1

INTERNAL/AI_AUTHORED。原有20条规则、1140组三规则组合保持不变。检验假设：共享两条规则的局部搜索能否在相同的120次不重复组合计数查询下，找到更多非空且K≤100的组合。对照为不重复随机搜索。固定种子1至16；每五次查询随机重启，其他查询从当前锚点的未访问单规则替换邻域随机选择，无邻居则随机回退。空集代价最大，非空合格组合按K升序，超预算按K升序。无调参。精确计数表仅作为模拟查询接口的后台，不向搜索提供未查询结果；两方法均计一次完整三规则查询，不是运行时间比较。精确全域参考与上一轮冻结计数相符。合格组合数量按组合计数，不等价于独立候选集数量；不导出组合身份，不晋级生产，不读取历史数据。保留全部16组结果，包括负结果。随机索引由固定xorshift32取模生成，非严格无偏抽样。

上一提交 fc45fa2134244fec168f99780268488de461203d 四项CI成功；专项46546880227两平台日志一致：011在80条参考规则下只拆分19个签名原子，最小布尔差异20，双规则替代差异880未改善常量基线；保留弱贡献及冲突证据，不晋级。加入后99223个原子，剩余上限777。历史失败谱系：有界替代模块导入缺陷已修复，当前无持续失败。main及PR #11/#13/#34核查不变，Issue #12开放。最早立项原件未取得，已核查README、数学定义、最新授权、上一轮台账以及既有三规则前沿文档。

实际执行结果：

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "domain": 100000,
  "ruleCount": 20,
  "triples": 1140,
  "budget": 120,
  "target": 100,
  "oracleFeasible": 38,
  "oracleZero": 68,
  "toyChecks": 512,
  "summary": {
    "random": {
      "runs": 16,
      "queries": 1920,
      "successes": 16,
      "feasible": 49,
      "zero": 114,
      "firstOrBudgetPlusOne": 608,
      "bestExact": 3
    },
    "local": {
      "runs": 16,
      "queries": 1920,
      "successes": 16,
      "feasible": 94,
      "zero": 101,
      "firstOrBudgetPlusOne": 436,
      "bestExact": 3
    }
  },
  "pair": {
    "moreFeasible": 14,
    "equalFeasible": 2,
    "lessFeasible": 0
  },
  "rows": [
    {
      "seed": 1,
      "random": {
        "queries": 120,
        "first": 21,
        "feasible": 3,
        "zero": 7,
        "bestK": 6
      },
      "local": {
        "queries": 120,
        "first": 21,
        "feasible": 5,
        "zero": 3,
        "bestK": 6
      }
    },
    {
      "seed": 2,
      "random": {
        "queries": 120,
        "first": 79,
        "feasible": 3,
        "zero": 6,
        "bestK": 6
      },
      "local": {
        "queries": 120,
        "first": 23,
        "feasible": 9,
        "zero": 0,
        "bestK": 6
      }
    },
    {
      "seed": 3,
      "random": {
        "queries": 120,
        "first": 24,
        "feasible": 2,
        "zero": 7,
        "bestK": 6
      },
      "local": {
        "queries": 120,
        "first": 15,
        "feasible": 3,
        "zero": 4,
        "bestK": 29
      }
    },
    {
      "seed": 4,
      "random": {
        "queries": 120,
        "first": 17,
        "feasible": 5,
        "zero": 6,
        "bestK": 54
      },
      "local": {
        "queries": 120,
        "first": 51,
        "feasible": 5,
        "zero": 9,
        "bestK": 54
      }
    },
    {
      "seed": 5,
      "random": {
        "queries": 120,
        "first": 83,
        "feasible": 3,
        "zero": 6,
        "bestK": 29
      },
      "local": {
        "queries": 120,
        "first": 45,
        "feasible": 9,
        "zero": 8,
        "bestK": 20
      }
    },
    {
      "seed": 6,
      "random": {
        "queries": 120,
        "first": 8,
        "feasible": 1,
        "zero": 4,
        "bestK": 36
      },
      "local": {
        "queries": 120,
        "first": 52,
        "feasible": 4,
        "zero": 4,
        "bestK": 66
      }
    },
    {
      "seed": 7,
      "random": {
        "queries": 120,
        "first": 18,
        "feasible": 3,
        "zero": 11,
        "bestK": 22
      },
      "local": {
        "queries": 120,
        "first": 2,
        "feasible": 6,
        "zero": 13,
        "bestK": 20
      }
    },
    {
      "seed": 8,
      "random": {
        "queries": 120,
        "first": 75,
        "feasible": 2,
        "zero": 11,
        "bestK": 29
      },
      "local": {
        "queries": 120,
        "first": 4,
        "feasible": 6,
        "zero": 8,
        "bestK": 20
      }
    },
    {
      "seed": 9,
      "random": {
        "queries": 120,
        "first": 11,
        "feasible": 5,
        "zero": 11,
        "bestK": 52
      },
      "local": {
        "queries": 120,
        "first": 4,
        "feasible": 8,
        "zero": 8,
        "bestK": 36
      }
    },
    {
      "seed": 10,
      "random": {
        "queries": 120,
        "first": 48,
        "feasible": 1,
        "zero": 6,
        "bestK": 34
      },
      "local": {
        "queries": 120,
        "first": 33,
        "feasible": 5,
        "zero": 5,
        "bestK": 22
      }
    },
    {
      "seed": 11,
      "random": {
        "queries": 120,
        "first": 16,
        "feasible": 3,
        "zero": 7,
        "bestK": 22
      },
      "local": {
        "queries": 120,
        "first": 4,
        "feasible": 5,
        "zero": 5,
        "bestK": 43
      }
    },
    {
      "seed": 12,
      "random": {
        "queries": 120,
        "first": 81,
        "feasible": 4,
        "zero": 7,
        "bestK": 22
      },
      "local": {
        "queries": 120,
        "first": 33,
        "feasible": 4,
        "zero": 8,
        "bestK": 22
      }
    },
    {
      "seed": 13,
      "random": {
        "queries": 120,
        "first": 54,
        "feasible": 3,
        "zero": 4,
        "bestK": 36
      },
      "local": {
        "queries": 120,
        "first": 15,
        "feasible": 9,
        "zero": 12,
        "bestK": 52
      }
    },
    {
      "seed": 14,
      "random": {
        "queries": 120,
        "first": 35,
        "feasible": 5,
        "zero": 6,
        "bestK": 43
      },
      "local": {
        "queries": 120,
        "first": 19,
        "feasible": 6,
        "zero": 1,
        "bestK": 34
      }
    },
    {
      "seed": 15,
      "random": {
        "queries": 120,
        "first": 15,
        "feasible": 2,
        "zero": 9,
        "bestK": 54
      },
      "local": {
        "queries": 120,
        "first": 89,
        "feasible": 4,
        "zero": 10,
        "bestK": 54
      }
    },
    {
      "seed": 16,
      "random": {
        "queries": 120,
        "first": 23,
        "feasible": 4,
        "zero": 6,
        "bestK": 52
      },
      "local": {
        "queries": 120,
        "first": 26,
        "feasible": 6,
        "zero": 3,
        "bestK": 6
      }
    }
  ]
}
```

复现：`node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`。本轮集成Node及双平台CI待验收，五分钟时限不变。

## 初心符合性审查
原始目标：可解释且不断增长的过滤算法库、组合优化。实质增量：相同查询预算下局部与随机组合搜索的可重复对照，经典邻域搜索，无数学原创性或跨项目成果声明。偏离判断：符合。纠偏：不把查询次数当实际时延或历史回溯覆盖；若局部搜索无稳定优势，保留负结果，不增加复杂搜索方法。下一轮唯一任务：核查集成验收后回归过滤规则的独立数学结构探索，或针对本轮明确反例提出一个可证伪的组合优化假设。
