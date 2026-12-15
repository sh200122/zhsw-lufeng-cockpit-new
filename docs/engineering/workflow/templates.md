# 任务与报告模板

> 权威入口：`index.md`。本文件只在索引触发时加载。

## 17. 最小记录模板



### 17.1 任务模板



```text

目标：

范围：

不在范围：

风险级别与依据：

engineeringDomains：

engineeringRuleFiles / engineeringRuleDigest：

ruleRoutingEvidence / ruleConflicts：

验收标准：

受影响模块/接口/数据：

验证命令：

发布与故障恢复要求：

负责人：

```



### 17.2 环境预检报告模板

```text

报告状态：Passed / Failed / Blocked

执行时间：

任务：

版本/commit 或工作树快照：

环境指纹：

清单来源：任务 / 仓库规则 / manifest / lockfile / 配置 / 验证要求

工程域、命中工程规范、engineeringRuleDigest、路由依据和冲突：

通过 / 失败 / 不适用数量：

检查结果：

失败项：

失败编号：

检查类别：

检查对象：

执行命令或操作：

预期结果：

实际结果：

退出码或状态：

原始错误摘要：

具体失败原因：

根因状态：Confirmed / Suspected / Unknown

影响范围：

是否阻断后续流程：

修复授权状态：Not Required / Automatic One-shot / Not Authorized / Explicitly Authorized

自动处置资格与判断依据：

明确修复指令摘要：

修复动作：

修复结果：

下一步处理：

证据路径：

总体结论和下一状态：

```

对应 JSON 至少包含：`runId`、`status`、`task`、`revision`、`environmentFingerprint`、`summary`、`checks`、`failures`、`repairAuthorization`、`repairs`、`evidence` 和 `nextState`。`repairs` 必须记录实际执行的 `Automatic One-shot` 和 `Explicitly Authorized` 修复，并包含原始失败、授权来源、判断依据、动作和结果；失败对象必须包含与 Markdown 模板相同的失败原因字段，敏感值只能写脱敏摘要。

### 17.3 验证记录模板



```text

环境：

时间（Static / Dynamic；E2E_QA / OCR 使用下述三项代替）：

执行开始时间（E2E_QA / OCR，ISO 8601 含时区或 NotStarted）：

执行结束时间（E2E_QA / OCR，ISO 8601 含时区或 NotStarted）：

执行时长（E2E_QA / OCR，非负整数毫秒，可附人类可读值）：

E2E 分阶段耗时（仅 E2E_QA 必填；非负整数毫秒；未启动、Not Applicable 或不适用阶段填 0；Reuse 沿用来源报告原值）：

setupMs：

waitMs：

actionMs：

cleanupMs：

artifactMs：

报告状态：

- Static / Dynamic：Passed / Failed / Blocked / Accepted Exception
- E2E_QA：Passed / Failed / Blocked / Flaky / Not Applicable / Accepted Exception
- OCR：Approved / Approved with risks / Changes requested / Blocked / Accepted Exception

版本/commit 或工作树快照：

freezeId：

parentFreezeId：

revisionKey：

engineeringDomains / engineeringRuleFiles / engineeringRuleDigest：

ruleRoutingEvidence / ruleConflicts：

canonical blob 摘要来源：`.gitattributes` / clean filter / Git plumbing

制品 digest：

门禁：Static / Dynamic / E2E_QA / OCR

convergenceId：

runReason：Initial / Reuse / Invalidated / RepairRerun

invalidatedDimensions：

convergenceRound：0 / 1

来源报告，如复用：

命令或步骤：

项目 E2E runner 来源、执行模式、选测映射和 required 回退原因（仅 E2E_QA）：

worker / shard（仅 E2E_QA）：

结果与退出码：

验收标准及对应断言：

证据路径：

最近 30 次同环境/同 suite 成功实际执行样本数及五项 P50/P95（仅 E2E_QA）：

未验证项及原因：

```


### 17.4 E2E/OCR 证据复用模板

```text

门禁：E2E_QA / OCR

freezeId：

parentFreezeId：

revisionKey：

gateKey：e2eKey / ocrKey

engineeringRuleDigest：

E2E_QA 键字段：e2eScopeDigest / e2eTestCodeDigest / qaScopeDigest / qaProcedureDigest

QA 不适用时：qaScopeDigest=NotApplicable / qaProcedureDigest=NotApplicable

convergenceId：

键字段摘要：

执行方式：执行 / 复用 / 失效重跑 / 修复后重跑

执行开始时间：包含时区的 ISO 8601 时间，或 NotStarted

执行结束时间：包含时区的 ISO 8601 时间，或 NotStarted

执行时长：非负整数毫秒，可以附加人类可读值

E2E 分阶段耗时（仅 E2E_QA 必填；非负整数毫秒；未启动、Not Applicable 或不适用阶段填 0；Reuse 沿用来源报告原值）：

setupMs：

waitMs：

actionMs：

cleanupMs：

artifactMs：

失效维度：C0 / C1 / C2 / C3 / E

convergenceRound：0 / 1

来源报告及附件：

Reuse 时：上述三项和五项 E2E 分阶段耗时沿用来源报告原值，不使用复用判定时间；来源报告缺少任一必需字段时不得复用

键一致性和附件可读性证据：

覆盖范围和结论：

未执行项及原因：

```


### 17.5 例外接受模板

```text

报告状态：Accepted Exception

被跳过的门禁：

无法执行的具体原因：

影响范围：

替代证据及路径：

最坏结果：

缓解和恢复措施：

风险接受人：

批准时间：

失效时间：

后续任务：

```

### 17.6 Phase 3.4 本地提交确认模板

```text

批准动作：local commit

计划纳入的文件：

排除文件：

提交信息：

freezeId / revisionKey：

engineeringDomains / engineeringRuleFiles / engineeringRuleDigest：

ruleRoutingEvidence / ruleConflicts：

证据继承检查：

批准人：

批准时间：

```

### 17.7 发布批准模板



```text

批准动作：ship

版本/commit：

engineeringDomains / engineeringRuleFiles / engineeringRuleDigest：

ruleRoutingEvidence / ruleConflicts：

交付目标：分支 / PR / 标签 / 制品仓库

批准人：

批准时间：

```
