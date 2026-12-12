# V4.0.03 冻结过滤规则检验族与多重试验控制

基线 6d2c93ffb64d06b3ba25515905ab32c53f8120fa。唯一任务：复用 V4.0.02 已验收的静态分辨量尾部计算，建立冻结检验族、完整结果台账及多重试验校正接口。不新增过滤规则。

## 输入与证据边界

冻结清单由 familyId、整数分数 alpha、全部 test ID、每项外部 bindingDigest、固定分区规模 sizes 和固定选择规模 k 构成。固定检验方向为包含并列的上尾；不允许观察值进入清单。1..64 项检验，每项 1..32 个抽象身份。清单规范化排序，alpha 约分，返回不可变字符串；结果逐一匹配 ID 和 bindingDigest，拒绝缺失、重复、额外、参数不合法的记录。未执行或无效项必须显式保留理由，任何未解决项均阻断整个检验族的校正结论。完整报告携带原冻结字符串。

bindingDigest 是调用方预先绑定的外部标识，不验证实际数据内容，也不能证明冻结发生在观察之前。真正的事前冻结需要独立可核验的提交、时间顺序与完整尝试记录；本接口不能消除事后更换清单、重复利用目标窗口、模型失配或漏记检验族的风险。均匀固定规模的静态比较器必须成立，才可解释其上尾比值。不自动接纳过滤规则，不读取历史数据。

## 精确多重试验控制

设有效尾部比值 p_i = tail_i / total_i。Bonferroni 校正为 min(1,m p_i)。Holm 校正按 p 从小到大排序（并列按 ID），第 j 项的校正值为 min(1,max_{l≤j}(m-l+1)p_(l))。所有乘法、比较与约分使用 BigInt 整数，不使用浮点阈值。

若每个真零假设的边际尾部比值为超均匀分布，Bonferroni 由并集界控制至少一个错误拒绝的概率不超过 alpha。Holm 中若出现首个真零假设拒绝，其排序位置之前均为非真零假设，剩余项数至少为真零假设数 m0；故存在一个真零假设 p≤alpha/m0，再用并集界得到同一保证。不要求不同检验独立。该结论是条件数学保证，不是历史回溯覆盖或统计模型成立的证明。

## 复现与限定验证

固定内部样例验证 Holm 与 Bonferroni 的不同决策、清单及结果顺序不影响结果、未解决项阻断、64项边界与退化并列。8身份共享均匀4子集的70个结果逐一枚举，独立计算210项原始尾部与210项校正；另70个混合零假设场景保留。共享场景 alpha=4/5 为产生非零拒绝的数学压力测试，非默认验收阈值；混合场景 alpha=1/2；固定步骤对照 alpha=1/20。实际 JavaScript 核心执行报告：{"classification":"INTERNAL/AI_AUTHORED","familyChecks":70,"tailChecks":210,"adjustedChecks":210,"partialNullChecks":70,"holmAny":28,"bonfAny":28,"partialNullAny":28,"invalid":17,"boundedFamily":64,"stepDown":{"holm":2,"bonferroni":1},"unresolvedBlocked":true}。

上述有限域验证不替代通用证明。所有实验 INTERNAL/AI_AUTHORED，不作为外部独立验证。复现：`node docs/research/algorithms/tests/test_frozen_family_audit_v4003.mjs`。独立 Node 执行及双平台CI待核验。未增加计时重复、随机试验或CI时限。未修改 main、生产过滤规则及历史数据，保留既有负结果。
