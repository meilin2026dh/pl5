# V4.1 degree-realization family: frozen gate disposition (2026-12-06)
 
INTERNAL/AI_AUTHORED; PL5-R1/R2. Source [fac6b2fc](https://github.com/meilin2026dh/pl5/commit/fac6b2fcb0e47189450ae143829559180e279a40); draft PR #34 head verified at source. Parent baseline b443455a. Single task: decide the frozen six-class family, not tune any class. Existing gate: nonempty intersection <=100, strict two-sided marginals, positive conditional minimum Boolean error.

## Evidence
[Static rule discovery run 47614683916](https://github.com/meilin2026dh/pl5/actions/runs/47614683916): Windows job 145972016040 and Ubuntu job 145972016271 completed successfully; exactly one family record in each log, parsed JSON identical field for field. Eight pull_request and one push workflow runs for the source all completed successfully. Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`. Full repository not rerun locally. Separate local Python graph enumeration confirmed all seven class counts, complement symmetry of realized degree sequences and conservation of 1024 graphs; not an independent reconstruction of the 95 reference masks.

## Disposition
All 570 positive-class/reference pairs have zero conditional error; no pair passes the frozen gate. Zero class is a negative control (95 further pairs). Reject all six classes for registration; retain evidence. No change to research 95/default 87 configurations. Exact individual intersection sizes were not exported in this log; no inferred counts. Static compression alone is insufficient.

The source implementation computes global error as the sum over complete old Boolean signature cells of min(class members, other members). Since each term is nonnegative, zero implies each class is a union of entire cells. Therefore all six positive classes and the zero class are exact Boolean functions of the frozen reference masks, even if they are not equivalent to a single mask. Intersecting any such class with any old reference cannot add distinctions. This establishes redundancy relative to unrestricted Boolean composition only, not equal execution cost or a short equivalent expression. The 99,495 cells include 422 nonsingleton cells covering 927 members; 99,073 singleton cells cannot be split. New structure should target actual distinctions on those nonsingleton cells rather than small retained size alone.

## Raw cross-platform record (both logs identical)
```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "task": "frozen graph degree realization multiplicity filtering family",
  "checks": 100000,
  "totalGraphs": 1024,
  "complementChecks": 3125,
  "counts": [
    99467,
    332,
    90,
    60,
    30,
    20,
    1
  ],
  "atoms": 99495,
  "residualAtoms": 422,
  "residualMembers": 927,
  "referenceCount": 95,
  "candidatePairs": 0,
  "oldGateControlMultiplicity": 1,
  "family": [
    {
      "residue": 0,
      "K": 99467,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 0,
      "candidate": false
    },
    {
      "residue": 1,
      "K": 332,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 1,
      "candidate": true
    },
    {
      "residue": 2,
      "K": 90,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 2,
      "candidate": true
    },
    {
      "residue": 3,
      "K": 60,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 3,
      "candidate": true
    },
    {
      "residue": 4,
      "K": 30,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 6,
      "candidate": true
    },
    {
      "residue": 5,
      "K": 20,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 7,
      "candidate": true
    },
    {
      "residue": 6,
      "K": 1,
      "globalMinErrors": 0,
      "positiveReferences": 0,
      "qualifying": [],
      "realizations": 12,
      "candidate": true
    }
  ],
  "decision": "research-only; full gate evidence pending review; no registration"
}
```

## Local census reproduction
```python
from collections import Counter
from itertools import combinations
edges=list(combinations(range(5),2))
c=Counter()
for m in range(1024):
    d=[0]*5
    for k,(a,b) in enumerate(edges):
        if m>>k&1:
            d[a]+=1
            d[b]+=1
    c[tuple(d)]+=1
h=Counter(c.values())
h[0]=100000-len(c)
assert sum(h.values())==100000
assert sum(k*v for k,v in h.items())==1024
assert all(c[tuple(4-x for x in d)]==v for d,v in c.items())
print(sorted(h.items()))
```
Observed: [(0, 99467), (1, 332), (2, 90), (3, 60), (6, 30), (7, 20), (12, 1)].

## STATE / 初心符合性审查
符合。原始目标为可解释过滤算法库、独立结构贡献及组合优化；沿用用户2026-12-05授权及已校准基线，最早完整立项原文仍缺。本轮实质增量为冻结图度数过滤规则族的负结果裁决，而非新增过滤规则。经典图计数不主张数学原创性，复用前轮近邻文献与跨讨论区核验（非穷尽），本轮不重复查新。V3内部复核，N1沿用，静态全域 E1、双平台执行复核；无新增历史回溯覆盖证据。R1/R2部分推进；R3/R4本轮未测，R5保持。无外部评阅。PR11/13仍为开放草稿，head分别 b5687f5e848d1fab567fcd15d8b1eb51d9e3b651、53425be6a80533c219f097e023209776b3330f24，PR11 base main c0e38040ec5f389d6444e64b90e7adc42adfca62；Issue12开放。历史失败谱系沿用源台账（035/036及二阶差分规则族负结果、PR33超时记录）。本轮仅新增裁决台账，不改原有实现或数据，不修改main，不合并。新台账提交CI另待核验。

下一轮唯一任务：从尚未验证的数学结构选定一个固定过滤规则族，先对422个非单例等价类验证是否存在真实分割；保留所有零贡献结果，正贡献者才进行全域冻结准入筛查，使用独立实现交叉验证。不降低100项及双边严格边际、条件正差异门槛；不按个别成员拟合。若无分割，立即归档负结果。 
