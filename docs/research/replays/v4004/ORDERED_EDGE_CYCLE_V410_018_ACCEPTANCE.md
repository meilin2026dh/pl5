# V4.1 过滤规则018研究级资产验收（2026-12-02）
INTERNAL/AI_AUTHORED；MCAR 2.0；唯一任务 PL5-R5：核验018增量注册跨平台兼容性，关闭封装支线。承接 MCAR2_PL5_CHARTER_STATE_20261202.md、ORDERED_EDGE_CYCLE_V410_018_DECISION.md、ORDERED_EDGE_CYCLE_V410_018_ASSET_STATE.md。当前授权A、历史摘要B，最早完整立项原文仍有缺口；复用校准，不重新立项。
## 开工验收与实际证据
输入固定SHA 60f11b01e225fd038304572a87ab5ecd36bff2ca。既定门槛：唯一018资产记录、K=120、固定指纹、100000成员独立一致、9类拒绝、4项对照、位图隔离、89对关系守恒与先前筛查一致、前89指纹保持、默认87及重复注册拒绝；两平台逐字段一致且四项CI成功，否则不验收。
实际读取GitHub Actions该SHA四项关联运行均 completed/success：
- 46789281372 专项静态规则发现，Ubuntu job 143147282147、Windows job 143147282511，全部步骤成功。
- 46789281382 冻结回放台账验收；46789281305 应用检查；46789281351 位图性能审计。
原始记录：两job日志各唯一assetId=V410_018 JSON，解析后逐字段一致：
```json
{"classification":"INTERNAL/AI_AUTHORED","assetId":"V410_018","version":"1.0.0","edgeAssetTest":{"K":120,"checks":100000,"rejected":9,"freshMask":true,"oracleWords":120,"controls":4},"maskSha256":"f7b202204b152446d4a98c894dce6a38b57a6c382932d03c7b297a286424576f","baselineConfigurations":87,"priorResearchConfigurations":89,"registeredResearchConfigurations":90,"deltaPairs":89,"priorFingerprintsUnchanged":true,"edgeDuplicateRejected":true,"scope":"research-only; no default execution or scoring change"}
```
核读同SHA测试源码末段：日志在四格关系逐项相等且守恒、资产与冻结掩码逐字节相等、先前配置指纹校验、默认范围校验、注册位图隔离及重复注册拒绝之后输出。双平台日志链接：https://github.com/meilin2026dh/pl5/actions/runs/46789281372/job/143147282147 与 https://github.com/meilin2026dh/pl5/actions/runs/46789281372/job/143147282511 。
复现命令：node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs。本轮读取既有原始CI证据并复核源码，不声称本地重新运行。无额外预算及历史窗口。
## 验收与反方审查
全部冻结门槛满足，正式认可第90个研究配置的增量注册，默认87不变。验收状态由本证据报告承载，保留被测目录中的CI_PENDING字样作为测试时冻结状态，不修改被测代码或指纹。K=120，压缩率99.88%；上一筛查仅一个新增签名原子，21项条件正差异共享该原子，独立增量极小。保留16项零差异及7项冲突。不得将配置数、静态压缩或跨平台一致性作为历史回溯覆盖或计算代价改善证据。V3/N0/E3（仅合成有限域双平台）；无数学原创性、外部评阅或跨项目成果主张。原始需求 R1/R2/R5 部分完成且018局部闭环；R3/R4本轮未测，整体交付仍部分完成。
## STATE 与初心符合性审查
符合：唯一任务直接完成R5可重复资产交付，不反复复核已验收功能。前期013/015/017条件负结果、016负对照修正、历史CI间歇超时及018微小增量均保留。PR #11/#13/#34开放草稿；前两head b5687f5e848d1fab567fcd15d8b1eb51d9e3b651、53425be6a80533c219f097e023209776b3330f24关联CI 5/5、10/10成功；main基线 c0e38040ec5f389d6444e64b90e7adc42adfca62；Issue #12开放。未修改main、历史数据、默认范围、评分、门槛，无强推合并。本轮仅新增报告，其提交CI须独立核查，不继承被测SHA结果。
下一轮唯一任务：结束018支线，发现不同数学空间的新过滤规则，先冻结单一候选定义与失败判据，以完整90研究配置进行全域成员独立复核及独立结构贡献筛查；保持既定严格双边边际、1≤K≤100交集正条件差异门槛，保留负结果。按MCAR 2.0节奏检查交付结构，避免重复空转。
