# V4.1 joint static expressivity: conditional non-redundancy of three candidates

INTERNAL/AI_AUTHORED. Hypothesis: all three discovered rules should contribute distinct Boolean expressivity after conditioning on the other two, rather than merely splitting the older 12-rule signatures. Test also against the expanded 70 named baseline configurations (12 frozen + 58 legacy, including aliases/constant). On each base signature atom, count the eight joint candidate output patterns. The exact minimum error for any deterministic three-output Boolean map is atom size minus its largest pattern count. For each candidate j, conditioning on other two output bits, its exact minimum Boolean disagreement is the sum of minority counts within paired patterns differing only at j. The number of such occupied pairs equals the unique atom gain when adding j last. A zero conditional error refutes independent Boolean expressivity against that reference inventory; a positive result is not statistical independence or historical coverage evidence. No optimization or production portfolio selection.

Actual JavaScript core results: 4096 small-domain cases checked against exhaustive deterministic mapping enumeration; reference-only full-domain result:

```json
{
  "domain": 100000,
  "baseCount": 12,
  "baseAtoms": 1079,
  "jointAtoms": 3618,
  "jointAtomGain": 2539,
  "mixedBaseAtoms": 908,
  "jointMinErrors": 51426,
  "individual": [
    {
      "id": "V410_001",
      "baseMinErrors": 3960,
      "conditionalMinErrors": 3936,
      "conditionalSplitAtoms": 373,
      "uniqueAtomGain": 373
    },
    {
      "id": "V410_002",
      "baseMinErrors": 36974,
      "conditionalMinErrors": 35991,
      "conditionalSplitAtoms": 1354,
      "uniqueAtomGain": 1354
    },
    {
      "id": "V410_003",
      "baseMinErrors": 19486,
      "conditionalMinErrors": 19374,
      "conditionalSplitAtoms": 1416,
      "uniqueAtomGain": 1416
    }
  ]
}
```

The expanded inventory must be checked by existing dual-platform CI; no claim that this run executed the 58 Python masks. Prior SHA 3555bfe85f7473a08817152cdcf8fcd069a4308a: all four workflows passed. Directly inspected both job logs of run 46420857787, jobs 141855343751 and 141855344395: candidate 003 against 72 reference configurations gives 96413 atoms, 693 split atoms, 817 minimum disagreements, no aliases/complements/conflicts; both platforms match. Preserve that reduction from 19374 disagreements on the smaller inventory, which is evidence of substantial overlap, not a failure to report.

Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs` with existing Python dependencies. Five-minute CI limit unchanged. No historical records read or modified.

## 初心符合性审查

原始目标：README 与当前明确授权均指向可解释过滤规则、组合运算、可验证候选集压缩；最早立项原件本轮未取得，不能以近轮支线替代原始目标。本轮实质增量：从成对排重升级为三候选联合表达与逐个条件非冗余证书，防止算法库虚增。数学计数为经典划分上的直接推论，不宣称数学原创性，不移植其他项目的未核验结果。偏离判断：符合，直接支持算法入库筛查；不等于历史回溯覆盖证据。纠偏：若扩展库条件差异为零，保留负结果并拒绝以该证据晋级；不重复验收已通过的旧检查。下一轮唯一任务：在本轮扩展库证据明确后，针对真实剩余签名混合结构探索一种新数学过滤算子并检验其独立贡献，不继续无增量归档。
