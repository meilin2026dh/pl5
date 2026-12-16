# V4.1 F11 distinct-root filtering family — frozen gate decision
2026-12-06 UTC. INTERNAL/AI_AUTHORED. PL5-R1/R2.
 
## Mission and admission
Reuse the approved 2026-12-05 mission baseline: explainable filtering library, independent Boolean structure, reproducible combination optimization. Earliest complete origin remains unavailable; prior cross-discussion comparison at source found no verified duplicate, not exhaustive. Source compared rule 010 (F5 irreducible quadratic factorization) and used the classical factor theorem; no mathematical novelty claimed. This round closes the one pending gate, not another family search. Inputs frozen at cb3e252b47925ea638321e6427d7331b326542e9. Pass requires positive conditional minimum Boolean error, nonempty intersection at most 100, and both strict marginals. Zero qualifying intersections means no registration.
 
## Evidence
Source: https://github.com/meilin2026dh/pl5/commit/cb3e252b47925ea638321e6427d7331b326542e9
Reproduce: `node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`.
Specialized workflow: https://github.com/meilin2026dh/pl5/actions/runs/47624501435
Ubuntu job 146002789415 and Windows job 146002789663 both succeeded. Parsed the exact JSON line identified by task "F11 distinct polynomial root filtering family" from each raw job log; JSON objects identical including the frozen census, split/error counts, conditional-positive counts and empty qualifying arrays.
All eight pull-request workflow runs (47624501539, 47624501492, 47624501486, 47624501495, 47624501477, 47624501543, 47624501506, 47624501435) and push run 47624498409 succeeded at the source SHA. Evidence-head CI not yet observed.
 
| Distinct roots | K | Split residual cells | Global minimum Boolean error | Positive conditional references | Qualifying pairs |
|---|---:|---:|---:|---:|---:|
|0|34829|171|178|83|0|
|1|37840|186|192|84|0|
|2|21016|134|141|83|0|
|3|4233|28|28|77|0|
|4|2081|16|16|74|0|
|Zero polynomial control|1|0|0|0|0|
 
Partition: 95 references, 99,495 cells, 422 nonsingleton cells, 927 residual members checked. Census sums to 100,000. Five frozen candidates x 95 references = 475 pairs: 401 positive conditional loss, 74 zero, no qualifying pairs. The zero polynomial is a control, not a candidate. Split counts are per class, not disjoint across classes. Source gate uses full-domain intersection counts and an independent counting path within the same implementation to check conditional errors and early cutoff certificates. Raw output does not separately report reasons for each failed positive pair; do not infer those counts. The positive global error proves these five masks are not exact Boolean functions of the old partition; this is not sufficient for frozen combination admission.
 
## Decision and limitations
No registration. Preserve the full negative combination result and positive structural evidence together. Research/default counts remain 95/87. No historical coverage evidence, no performance claim. Read source patch, gate implementation, and both CI logs; no local full-repository rerun or independent reconstruction of 95 masks this round. V3 internal cross-checks / N1 prior inventory check / E3 cross-platform static validation (not field validation). No external review.
Main c0e38040ec5f389d6444e64b90e7adc42adfca62; PR #11 open draft b5687f5e848d1fab567fcd15d8b1eb51d9e3b651; PR #13 open draft 53425be6a80533c219f097e023209776b3330f24; Issue #12 open. Prior failure lineage retained at PR #33/#34, not re-audited exhaustively this round. No main changes, no merge.
 
## STATE / 初心符合性审查
符合。原始目标仍为可解释过滤算法库及组合优化。实质增量：完成待决数学结构规则族的双平台冻结准入裁决，区分独立布尔结构贡献与组合准入；不以单项压缩或全域静态结果替代历史回溯覆盖。R1/R2 partial; R3/R4 unmeasured; R5 unchanged. 沿用已校准基线与跨讨论区承接记录，未重复穷尽检索。无数学原创性主张。保持门槛不变，不继续扩展F11参数。下一轮唯一任务：冻结另一种尚未验证的、具有可解释数学结构且能够形成较稀疏类别的过滤规则族，先做语义去重与残差检验；存在结构贡献才运行全域冻结准入。无合格组合则归档负结果。
