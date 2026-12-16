# V4.1 candidate 005 — binary affine-plane support

INTERNAL/AI_AUTHORED. Fixed before the full-domain scan: encode decimal digits as four-bit vectors over F2; retain exactly when the distinct support contains four distinct vectors whose XOR is zero. In F2^4 these form an affine plane. For support sizes four and five, affine dependence is equivalent because a nonempty dependency has even cardinality, two distinct vectors cannot cancel, and six exceeds the support size. Independent oracle uses GF(2) elimination of difference vectors. All C(10,4)+C(10,5)=462 supports were audited, with 240 ordered words per four-element support and 120 per five-element support. No historical data used. No mathematical originality claim. The fixed hypothesis is additional signature refinement beyond current rules. Zero conditional difference in the expanded registry rejects that claim; positive difference alone does not certify improved historical coverage.

Actual local JavaScript core results:
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "rule": "four distinct values form affine plane in F2^4",
  "K": 17280,
  "supportChecks": 462,
  "positive4": 18,
  "positive5": 108,
  "membershipChecks": 100000,
  "rotationChecks": 100000,
  "xorChecks": 100000,
  "referenceCount": 16,
  "atoms": 4439,
  "splitAtoms": 1633,
  "minErrors": 15503,
  "matches": [],
  "conflicts": [
    "V410_001"
  ]
}
```

Prior head f0c1e30c0242948f0b2ea8a24938a9a65c0dbf06: all four workflows succeeded. The Windows and Ubuntu logs of run 46431909008 agree: 73 reference masks have 97106 atoms; candidate 004 adds 244 atoms, minimum difference 291, compared with 7468 under 15 masks. This is retained as negative evidence of substantial overlap; after 004 the registry has 97350 atoms, so any further candidate can add at most 2650 atoms. The new 74-mask audit is pending, not an admission or a claim of a complete historical-parameter census. Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`; existing Python dependencies and five-minute CI limit unchanged. No production promotion or portfolio selection.

## 初心符合性审查
原始目标：可解释、持续增长的过滤算法库与组合优化；已读取仓库README、数学过滤定义及上一轮台账，最早立项原件仍未取得。实质增量：二元有限域仿射结构的新候选、独立秩检验与全域验证；不主张经典数学本身原创或跨项目成果。偏离判断：符合。扩展库的剩余结构空间有限，必须保留零贡献及重叠证据，不能以增加算子数量代替有效结构贡献。下一轮唯一任务：根据005扩展库验收结果，研究剩余签名结构的可解释过滤贡献或明确拒绝该候选，不重复归档已通过的验收。
