# V4.1 过滤规则014：研究级资产增量注册验收

INTERNAL/AI_AUTHORED。日期：2026-12-01。本轮唯一任务：对已封装的第88个研究配置核验跨平台增量注册契约，不开发新规则或扩展评分指标。

## 验收证据

被测提交：c05cfc078ea4829a25db8f185318aff02f9ee358。四项 Actions 均为 completed/success：
- 静态过滤规则发现：https://github.com/meilin2026dh/pl5/actions/runs/46639484696
- 应用检查：https://github.com/meilin2026dh/pl5/actions/runs/46639484830
- 冻结回溯台账：https://github.com/meilin2026dh/pl5/actions/runs/46639484961
- 位图执行审计：https://github.com/meilin2026dh/pl5/actions/runs/46639485017

专项 Windows job 142614583019 与 Ubuntu job 142614583277 均 success。独立读取两份日志的增量注册 JSON 记录并逐字段比较，完全一致：

```json
{
  "classification": "INTERNAL/AI_AUTHORED",
  "assetId": "V410_014",
  "version": "1.0.0",
  "assetTest": {
    "K": 832,
    "checks": 100000,
    "rejected": 9,
    "freshMask": true
  },
  "maskSha256": "17199c182a3a62a6e7a1c2ed7a318cfff42ac9e6f02c055cb5a6c32fcc1a6374",
  "baselineConfigurations": 87,
  "registeredResearchConfigurations": 88,
  "deltaPairs": 87,
  "baselineFingerprintsUnchanged": true,
  "duplicateRejected": true,
  "scope": "research-only; no default execution or scoring change"
}
```

复现：`node docs/research/replays/v4004/test_legacy_registry_bridge_v4013.mjs`，既有五分钟 CI 预算保持不变。本轮读取实际 CI 日志而非重复执行已验收代码。原87配置的位图指纹不变，新增87对关系校验通过，副本隔离、重复ID拒绝及九类非法输入拒绝通过。

## 判定

V410_014 v1.0.0 在上述被测 SHA 下通过研究级资产增量注册及跨平台兼容验收。统一目录的 REGISTERED_RESEARCH_CI_PENDING 是被测提交的冻结登记状态，保留原测试契约；本文件作为其外部验收凭据，不将代码中的登记状态误读为当前证据状态。原87配置的默认硬过滤、执行和评分范围保持不变。研究级资产数量为88，不等同生产默认配置数，也不等同独立规则数。未验证新的历史回溯覆盖及历史误删率；014的有限静态结构贡献不作扩大解释。

main=c0e38040ec5f389d6444e64b90e7adc42adfca62；PR #11/#13 草稿头 b5687f5e848d1fab567fcd15d8b1eb51d9e3b651 / 53425be6a80533c219f097e023209776b3330f24，分别5/10项CI成功；PR #34草稿；Issue #12开放。此前013负结果及历史失败谱系沿用。未读取或修改历史数据，不修改main，不调整权重，不自动合并。新报告提交的CI不得沿用被测提交结果。

## 初心符合性审查

原始目标：持续增长的可解释过滤算法库、候选集压缩和多约束组合优化；复用 PROJECT_ORIGIN_CALIBRATION_20261201.md 已校准基线，最早完整立项原文仍有缺口。实质增量：闭合014研究级资产从发现、独立筛查、封装到跨平台验收的证据链。不主张数学原创性或跨项目成果。偏离判断：符合。纠偏：本项验收完成，停止继续扩展资产附属指标。下一轮唯一任务：冻结一个不同数学空间的新过滤规则定义，做全域独立验算和完整88配置的结构贡献筛查；不事后改变固定晋级门槛。
