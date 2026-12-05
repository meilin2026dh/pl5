# V4.1 candidate 011 — five-cycle spectral energy equality

INTERNAL/AI_AUTHORED. Fixed rule: at least three distinct values, with C1=C2, where Cj=sum_i d_i*d_(i+j mod 5). For the unnormalized discrete Fourier transform F, |F1|²−|F2|²=√5(C1−C2), by cos(2π/5)−cos(4π/5)=√5/2. The implementation uses integers only. Independent oracle compares squared distances on the five side pairs against the five diagonal pairs: each energy is 2C0−2Cj. Rotation, reflection of values, index stride two (swaps energies), and translation to minimum zero preserve the condition. Count also checked via translation classes: a normalized positive word with maximum M has 10−M distinct translations. The distinct-value gate excludes trivial low-support cases. Classical Fourier identity, no mathematical originality claim.

Frozen local result (actual execution of repository functions and new predicate in JavaScript):

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "equal nontrivial five-cycle spectral energies",
  "K": 880,
  "supportCounts": [
    0,
    0,
    0,
    200,
    560,
    120
  ],
  "normalizedCount": 280,
  "translatedCount": 880,
  "memberChecks": 100000,
  "rotationChecks": 100000,
  "reflectionChecks": 100000,
  "strideChecks": 100000,
  "translationChecks": 100000,
  "referenceCount": 22,
  "atoms": 20803,
  "splitAtoms": 384,
  "minErrors": 778,
  "matches": [],
  "conflicts": [
    "spectral_C1_gt_C2",
    "V410_001",
    "V410_007",
    "V410_008"
  ],
  "bounded": {
    "domain": 100000,
    "referenceCount": 22,
    "targetId": "V410_011",
    "K": 880,
    "pairs": 231,
    "zero": {
      "loss": 880,
      "table": 0
    },
    "one": {
      "ids": [
        "mod2_zero"
      ],
      "loss": 880,
      "table": 0
    },
    "two": {
      "ids": [
        "mod2_zero",
        "mod3_zero"
      ],
      "loss": 880,
      "table": 0
    }
  }
}
```

The 22-rule local reference includes all prior research candidates, not a promoted library. Prior candidate 010 split only 93 expanded atoms; current candidate chosen for a different mathematical structure, not fitted to residual identities. The full 80-reference audit, standalone Node execution and two-platform CI are pending. Prior head 458c6116817f69573426b765d5519fbe9c0d17da: all four CI workflows successful; no timeout expansion, no new dependencies. Reproduce `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing Python scientific dependencies. No historical records accessed or modified. No production rule promotion or combination selection. Retain negative evidence, including any constant-baseline tie and positive-constraint conflicts. Static membership differences and compression do not establish historical replay coverage.

## 初心符合性审查
原始目标：可解释且不断增长的过滤算法库及约束组合优化。已核查README、数学过滤定义、最新授权及上一轮台账，最早立项原件未取得。本轮增量为五点循环频谱能量相等的整数过滤谓词、独立距离能量验证及有界替代检验；采用经典离散傅里叶恒等式，不主张数学原创性或跨项目成果。偏离判断：符合。纠偏：保留弱独立贡献和约束冲突，不以签名划分增长或单规则压缩代替历史回溯覆盖。下一轮唯一任务：核查扩展结果；若独立贡献仍弱，转向固定预算下非冗余规则的组合搜索效率验证。
