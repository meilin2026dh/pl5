# V4.0.05 冻结历史回溯台账专项验收

分类：INTERNAL/AI_AUTHORED（验收程序）。基线 ea653ba75ebeb3799ea6de06f5a8a40fc0cbe767。只新增验收测试，不改变过滤规则、组合优化计划、历史数据、原回溯报告。

已检查 draft PR #11/#13/#34 和 Issue #12，main 保持 c0e38040ec5f389d6444e64b90e7adc42adfca62。原提交的 application 和 bitmap workflow 均成功，但现有任务没有执行十年回溯脚本，不能作为该脚本的专项验收。

检验假设：逐期台账及年度、时间窗、总计能够独立重建，且完整冻结回溯输出与归档完全一致。独立等差集合成员核验 10458 次，3486 条随机对照嵌套关系、11 个年度组、3 个时间窗重算；5 种人为篡改均被拒绝。以上核心检查已经在 JavaScript 环境实际完成。完整 Node 子进程重放与跨平台 CI 是新增验收门，尚未运行确认。随机等量对照的完整复现使用原实现，不冒充独立随机生成器。仅验证历史回溯可重复性，不证明历史数据全量认证或过滤效果改善。

数据 blob 1a499c8c88660d859bd2b8a96f8a6421d0b22846，报告 blob 247047a114c043386a6e6dbe89a5be5441bfb668。新增局部 Git 字节保护，避免 Windows 检出转换 CSV，不改变原数据 blob。

命令：`node docs/research/replays/v4004/test_static_replay_v4005.mjs`。独立 Ubuntu/Windows Node 22 专项工作流，无新依赖。通过前不宣布跨平台验收；不修改 main、不自动合并。
