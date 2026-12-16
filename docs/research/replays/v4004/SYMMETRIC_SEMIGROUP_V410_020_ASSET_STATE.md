# V4.1 过滤规则020版本化封装（2026-12-02）
INTERNAL/AI_AUTHORED；MCAR 2.0；唯一任务 PL5-R5，依赖R1/R2冻结判定。复用 MCAR2_PL5_CHARTER_STATE_20261202.md、PROJECT_ORIGIN_CALIBRATION_20261201.md、v410_020_cross_platform_evidence.json。当前授权A、历史摘要B，最早完整立项原文仍有缺口。父SHA 54742f01b46efc03ef65ebcfd2564bddcbb3866d 四项CI均成功（46826221918、46826221849、46826221852、46826221901）。
开工验收：固定020语义指纹与K=286，独立全集一致、非法输入拒绝、位图隔离、90对增量关系、前90指纹和默认87保持、重复注册拒绝、双平台一致；任一失败不验收。原专项预算，不增加过滤规则或历史窗口。
实际增量：新增 symmetric_semigroup_asset_v4050.mjs、统一目录第91个待CI研究配置、兼容测试及本STATE。模块同源函数在独立JS执行环境实际得到 {"K":286,"checks":100000,"positiveCoordinates":59049,"rejected":9,"freshMask":true,"controls":5}。完整仓库未在本地执行，固定SHA256、90对增量关系及跨平台验收由新增CI检验，尚未通过。复现：node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs。
内部五职能自审：冻结定义、Kunz携位不等式与可达性独立实现、零坐标排除与非法输入区分、正负对照、位图隔离、冻结资产兼容。020仅新增拆分一个既有签名原子，21项目标交集中仅1项正贡献（K=100）；4005对替代检验未建立代价优势。保留013/015/017/019负结果、016负对照修正及历史CI间歇超时。经典数学结构应用，N0；不主张数学原创性、跨项目成果、历史回溯覆盖或计算代价改善。本轮 V3/N0/E1（仅模块成员内部独立复核）；上一E3仅限合成有限域跨平台筛查。
初心符合性审查：符合，R5直接贡献为版本化可复用过滤资产与兼容验证；R1/R2部分（冻结既有判定），R3/R4本轮未测，R5部分（封装完成、跨平台待验）。整体交付部分完成。纠偏：不以微小结构贡献替代目标覆盖，不改晋级门槛、评分、历史数据、main及默认87范围。无强推、合并。
STATE 下一轮唯一任务：核验本提交完整跨平台原始结果，检查唯一assetId=V410_020记录逐字段一致、K=286、90对关系、前90指纹、默认87及重复注册拒绝；失败保留并纠偏，通过后结束020封装支线，回归新数学过滤规则发现。

## 接续验收（2026-12-02，PL5-R5，唯一任务）
冻结被测 head 21e940c462a6172c2e79d53d82306d780ef81b79；PR #34 开放草稿，CI测试合成合并头 9b64671，日志明确标识被测head及基线 5b2e2da400ff063ea5000eec81bbb59ba0a9ee68。四项关联CI均 completed/success：46835133069（冻结回放）、46835133015（静态规则发现）、46835133085（应用检查）、46835133000（位图审计）。专项双平台作业 Windows 143301590475、Ubuntu 143301590923 均 success，执行 node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs。直接读取原始日志：每个作业恰有一个assetId=V410_020记录及一个candidate=V410_020记录，解析JSON后逐字段完全一致，候选90对关系独立复算计数守恒。原始双平台资产记录（两份相同）：
```json
{"classification":"INTERNAL/AI_AUTHORED","assetId":"V410_020","version":"1.0.0","semigroupAssetTest":{"K":286,"checks":100000,"positiveCoordinates":59049,"rejected":9,"freshMask":true,"controls":5},"maskSha256":"3f0cad193f1b91a970db382359f886ff6a8b9fa5c1eb581ee53c7abb8d311661","baselineConfigurations":87,"priorResearchConfigurations":90,"registeredResearchConfigurations":91,"deltaPairs":90,"priorFingerprintsUnchanged":true,"semigroupDuplicateRejected":true,"scope":"research-only; no default execution or scoring change"}
```
判定：冻结门槛全部通过，正式验收第91个研究配置，默认87不变。单规则静态压缩率99.714%。维持020仅拆分1个签名原子、21项合格交集仅1项独立增量（K=100）的限定结论；保留20项条件负结果、既有013/015/017/019不晋级、016负对照修正、CI间歇超时谱系。N0，V3（内部独立成员复核及兼容性），E3（仅合成有限域跨平台复现）；无数学原创性、历史回溯覆盖或计算代价改善主张，无外部评阅。此轮仅更新STATE验收证据，不重新运行完整仓库本地测试，不改算法或历史数据；新报告提交CI须单独核验。
初心符合性审查：复读项目宪章及初心校准文档，当前授权A、历史确认摘要B、最早完整立项原文仍缺失。符合；直接贡献为R5跨平台资产交付闭环，R1/R2保持冻结的微小结构增量，R3/R4本轮未测，需求/交付整体仍部分完成。无跨项目新增主张。主线纠偏：结束020封装支线，不以重复CI归档替代新规则发现。PR #11/#13仍开放草稿，head分别b5687f5e848d1fab567fcd15d8b1eb51d9e3b651、53425be6a80533c219f097e023209776b3330f24，main c0e38040ec5f389d6444e64b90e7adc42adfca62（PR #11 base）；Issue #12开放。无main、评分、默认范围、历史数据、门槛修改，无强推、合并。
STATE 下一轮唯一任务：从不同数学空间发现一个可解释过滤规则，先核查库内近邻，冻结成员定义及独立实现、91配置全域筛查、4095对有界替代、至少一项严格双边边际且1≤K≤100的交集条件最小差异为正；保留负结果，未达门槛不晋级，不扩展020。沿用原预算。
