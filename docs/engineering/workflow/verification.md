# 静态校验、动态验证与完成前验证

> 权威入口：`index.md`。本文件只在索引触发时加载。

## 8. 验证门禁

### 8.0 预检前置条件

开始静态校验或动态验证前，必须存在当前任务有效且总体状态为 `Passed` 的环境预检报告。预检报告、环境指纹或附件不可读取，或者存在未解决的必需项时，不得启动验证。

验证不得重复预检已经执行且环境指纹未变化的工具存在性、依赖解析、服务 healthcheck 或最小启动探针。manifest、lockfile、配置、基础设施、工具版本、权限、服务地址、目标环境或验证范围变化后，必须按 [preflight.md](preflight.md) 使受影响结果失效并重跑；除一次可确定修复项可自动处置一次外，重跑结果非 `Passed` 时报告并停止，不得进入验证。

### 8.1 通用要求

所有变更必须执行与受影响范围对应的最低验证。Phase 3.4 提交前，验证记录必须绑定工作树快照和 `revisionKey`，不要求绑定尚未创建的最终 commit；已有 commit 时同时记录 commit。有制品时还必须绑定制品 digest。记录必须包含：

```text
命令或操作步骤
执行环境
执行时间；E2E_QA 和 OCR 使用第 8.1.1 节的执行开始时间、执行结束时间和执行时长代替，E2E_QA 还必须记录 E2E 分阶段耗时
版本/commit 或工作树快照
revisionKey
engineeringDomains、engineeringRuleFiles 和 engineeringRuleDigest
制品 digest，如有
退出码或明确结果
通过数量、失败数量及每条验收标准对应的断言结果
日志、截图、trace 或报告路径
未执行项及原因
预检报告路径和环境指纹
```

待审内容、制品、配置或运行环境发生变化后，受影响验证必须重新执行。仅正式 commit ID 变化但满足第 8.1.3 节继承条件时不机械重跑。发布记录必须引用最终 commit、对应冻结记录及制品 digest。

未执行的检查必须标记为 `未验证`，禁止写成“通过”“完成”或“无问题”。

验证应当按成本从低到高执行：

```text
静态校验 -> 单元/集成/契约测试 -> 构建或 dry-run -> E2E / gstack QA -> OCR
```

低成本门禁失败时，任务返回 `In Progress` 并先修复失败项；不得继续启动更高成本的 E2E、QA 或 OCR 来掩盖失败。用户可见或集成路径仍命中
[e2e.md](e2e.md) 的 required E2E 条件时，低成本验证通过后必须继续执行 required E2E。

同一 `revisionKey` 或门禁证据键已经生成、可读取且范围匹配的验证记录可以被后续步骤复用，不需要重复执行同一门禁。以下情况必须重新执行受影响验证：

- `revisionKey`、制品 digest、配置或运行环境发生变化；
- 本次修改触及该验证覆盖的文件、契约、数据或用户路径；
- 报告缺少命令、环境、时间、结果、断言或证据路径，或者既未绑定当前正式 commit 也未绑定当前工作树 `revisionKey`；
- 报告范围与当前验收标准不匹配。

### 8.1.1 不可变验证冻结、规范化摘要与证据键

预检、受影响静态校验、单元测试、集成测试、契约测试和构建通过后，开始首个昂贵门禁前必须生成验证冻结记录：

```text
freezeId
parentFreezeId，初始 freeze 为空，修复产生的子 freeze 必填
baseRevision
工作树快照标识
任务和风险级别
验收标准摘要及 digest
设计摘要及 digest
受审文件路径、canonicalBlobDigest 及摘要来源
制品 digest，如有
E2E 范围及 digest
QA 范围及步骤 digest
OCR 规则集合及 digest
工程域、工程规范集合、engineeringRuleDigest、路由依据和冲突
环境指纹
生成时间
```

一个 `freezeId` 只表示一个不可变的受审内容版本。freeze 创建后禁止修改 `baseRevision`、受审文件、canonical blob 摘要、制品摘要、验收摘要、设计摘要、OCR 规则摘要、工程规范集合或 `engineeringRuleDigest`。任何修复或范围变化使这些字段发生变化时，必须创建新的 `freezeId` 并通过 `parentFreezeId` 引用直接前序 freeze；禁止覆盖旧 freeze 或在旧 freeze 上宣称修复后的结果。仅 C0 记账/展示文件变化，且这些文件未纳入 `reviewedFiles`、不改变证据语义时，可以继续引用原 freeze。

文件摘要必须基于 Git 按目标仓库相对路径应用 `.gitattributes` 和 clean filter 后的 canonical blob 内容，不得直接基于工作树原始字节。冻结前必须确认相关 attributes 和 clean filter 可用且结果确定；`.gitattributes`、clean filter 定义或受影响路径规则变化时必须重新生成 freeze。实现可以使用等价于 `git hash-object --path=<repo-relative-path> --stdin` 的 Git plumbing 取得 canonical blob，再按工作流规定的摘要算法生成 `canonicalBlobDigest`。因此只有 CRLF/LF 工作树表现差异、而 canonical blob 相同时，不得产生新的 `revisionKey`。

证据键使用稳定字段的规范化 JSON 摘要。数组必须按路径或稳定标识排序。时间、日志路径、附件绝对路径、字段展示顺序和报告排版不得参与键计算。

```text
revisionKey = digest({
  baseRevision,
  reviewedFiles: [{ path, canonicalBlobDigest }],
  artifactDigests
})

e2eKey = digest({
  revisionKey,
  environmentFingerprint,
  e2eScopeDigest,
  e2eTestCodeDigest,
  qaScopeDigest,
  qaProcedureDigest
})

ocrKey = digest({
  revisionKey,
  acceptanceDigest,
  designDigest,
  ocrRuleDigest,
  engineeringRuleDigest,
  evidenceSummaryDigest
})
```

`e2eTestCodeDigest` 必须覆盖项目实际声明的 E2E 命令、依赖元数据、runner 配置、变更映射、fixture 和测试代码的 canonical blob 清单，不绑定固定目录。`e2eScopeDigest` 必须覆盖执行模式、实际用例、映射命中、未知项和 required 回退原因；项目 runner 或映射变化属于 C1，禁止仅因路径或报告格式不变而复用旧键。

E2E_QA 和 OCR 报告的时间字段必须满足：

- 实际启动 runner 或 OCR 后，无论结果为 Passed、Failed、Flaky、Approved、Approved with risks、Changes requested、超时或取消，都记录实际开始和结束时间；两者使用包含时区的 ISO 8601 格式；
- `执行时长` 使用工具实际计时得到的非负整数毫秒，可以附加人类可读值；禁止只记录格式化字符串作为机器判定值；
- runner 或 OCR 尚未启动即进入 `Blocked` 或 `Accepted Exception` 时，开始时间和结束时间均记录 `NotStarted`，执行时长记录 `0 ms`，不得使用报告生成时间伪造执行窗口；
- E2E_QA 判定为 `Not Applicable` 时，开始时间和结束时间均记录 `NotStarted`，执行时长记录 `0 ms`；该状态不适用于 OCR；
- `runReason=Reuse` 时沿用来源报告的开始时间、结束时间和执行时长，并引用来源报告；复用判定时间不得写成新的执行时间。

E2E_QA 报告还必须使用非负整数毫秒记录以下 E2E 分阶段耗时：

```text
setupMs：运行准备、会话或资源初始化和测试数据准备
waitMs：等待可观察 UI、网络、事件、队列或持久化结果；不得包含固定 sleep
actionMs：操作、请求、断言和结果读取；不重复计算已归入 waitMs 的等待区间
cleanupMs：测试数据和任务资源清理
artifactMs：trace、日志、截图、视频、原始报告和正式报告的收集与写入
```

runner 启动后的 Passed、Failed、Flaky、超时或取消必须记录已完成阶段和当前阶段的实际耗时，未开始或不适用的阶段记录 `0`；runner 启动前进入 Blocked、Not Applicable 或 Accepted Exception 时五项均记录 `0`。`runReason=Reuse` 时沿用来源报告的五项原值并引用来源报告；缺少任一字段的来源报告不满足当前复用契约。

五项是 runner 归因的累计诊断值，不要求其总和等于执行时长：并行用例的计时区间可以重叠，框架调度等开销也可以不归入五项。计时必须来自实际运行计时，不得根据日志时间戳或总时长估算、平均分配或补写。

项目 runner 应按相同环境和稳定 suite 标识汇总最近 30 次 `Passed` 实际执行的五项 P50/P95；`Reuse`、`Not Applicable`、runner 启动前 `Blocked` 和 `Flaky` 不进入成功基线。样本不足时必须报告实际数量和空统计，不得补值；该统计只形成性能优化闭环，不参与证据键。

执行开始时间、执行结束时间、执行时长和五项 E2E 分阶段耗时属于运行元数据，不参与 `revisionKey`、`e2eKey`、`ocrKey`、`evidenceSummaryDigest` 或其他证据键计算。

`qaScopeDigest` 覆盖 QA 验收路径、角色和检查范围；`qaProcedureDigest` 覆盖有序操作、断言和工具模式。QA 不适用时两个字段使用稳定的 `NotApplicable` 值。执行时间、执行开始时间、执行结束时间、执行时长、五项 E2E 分阶段耗时、附件路径、日志顺序和报告排版不得参与这两个摘要。保留 `e2eKey` 名称用于兼容现有报告，但该键绑定整个 `E2E_QA` 行为门禁。

`evidenceSummaryDigest` 只包含会影响审查结论的门禁状态、覆盖验收标准、失败/Flaky/未执行项、关键环境限制和风险摘要。仅执行时间、执行开始时间、执行结束时间、执行时长、五项 E2E 分阶段耗时、附件路径、日志顺序或排版变化时，该摘要不得变化。

同一证据键已有完整、可读取、无未完成项且满足当前报告契约的结果时必须复用，不得重新执行昂贵门禁。复用记录必须引用来源报告和附件、验证键一致、说明附件可读，并将 `runReason` 记为 `Reuse`；复用不计作一次新的通过执行。

E2E 与 QA 构成一个 `E2E_QA` 行为门禁收敛链，OCR 构成独立的 `OCR` 审查门禁收敛链。每条收敛链必须记录：

```text
gate: E2E_QA / OCR
convergenceId
convergenceRound: 0 / 1
freezeId
parentFreezeId
runReason: Initial / Reuse / Invalidated / RepairRerun
```

首次执行使用 `convergenceRound=0`。复用既有证据不增加 round。门禁失败后的唯一聚合修复批次如果改变受审内容，必须创建子 freeze，沿用该门禁的 `convergenceId`，并以 `convergenceRound=1` 执行最小范围重跑。E2E 和 QA 共享这一次行为修复预算；OCR 另有一次独立审查修复预算。任一门禁在 round 1 后再次失败时禁止创建 round 2，必须停止自动执行。`convergenceRound` 属于门禁收敛链，不是 freeze 的可变属性。

昂贵门禁报告必须记录：

```text
freezeId
parentFreezeId
revisionKey
gateKey
convergenceId
runReason: Initial / Reuse / Invalidated / RepairRerun
invalidatedDimensions
convergenceRound: 0 / 1
sourceReport，如复用
```

### 8.1.2 变化分类与最小重跑

| 类别 | 变化示例 | 必须重跑 |
|---|---|---|
| C0 记账/展示 | Trellis journal、任务状态、归档路径、报告排版、时间和附件路径 | 不创建新 freeze，不重跑门禁；只检查引用和附件完整性 |
| C1 验证资产 | E2E runner、命令、映射、用例、fixture、断言、验证范围、QA 范围或 QA 步骤 | 创建子 freeze；重算 `e2eKey`；受影响静态检查和 QA；修改用例连续 3 次；required suite 1 次；受审 diff 变化时 OCR |
| C2 运行行为 | 产品代码、运行配置、接口、持久化或用户流程 | 创建子 freeze；受影响静态/单元/集成/构建；目标 E2E；required suite 1 次；OCR |
| C3 需求/审查契约 | 验收标准、设计、风险级别、OCR 规则、工程规范内容/命中集合/路由逻辑/优先级 | 创建子 freeze；重新计算验证与 E2E 范围、`engineeringRuleDigest` 和 `ocrKey`；受影响静态检查、E2E 和 OCR |
| E 环境 | 账号、浏览器、服务地址、基础设施或外部 sandbox | 预检和受影响 E2E；只有 `evidenceSummaryDigest` 变化时 OCR |

无法唯一分类时必须上调到影响更大的类别；同时命中多类时取重跑范围并集。禁止把 C1-C3 或 E 错标为 C0 来复用旧证据。

### 8.1.3 最终提交继承证据

Phase 3.4 最终提交可以继承提交前冻结版本的证据，但必须同时满足：

1. `baseRevision` 与最终提交的父版本关系一致；
2. 最终提交内全部受审文件的路径和 canonical Git blob digest 与 `revisionKey` 清单一致；
3. 没有新增未冻结的任务范围内运行时文件；
4. 差异仅为 C0 记账/展示文件时，不改变运行证据结论。

任一条件不满足时不得继承证据，必须按第 8.1.2 节重跑。全部条件满足时，最终提交继承绑定该 `revisionKey` 的静态校验、动态验证、E2E、QA 和 OCR 全部匹配证据。继承记录必须同时引用最终 commit、`freezeId`、`revisionKey` 和所有来源报告。

### 8.2 触发条件与最低验证

| 变更触发条件             | 最低验证                                                                                      |
|--------------------------|-----------------------------------------------------------------------------------------------|
| 任意可执行代码变更       | 受影响模块的 lint、typecheck、单元测试和 build；仓库不存在某项命令时记录“不适用”及依据        |
| 缺陷修复                 | 原问题复现步骤；修复前失败、修复后通过的回归检查                                              |
| 用户界面或浏览器行为变更 | gstack `/browse` 验证每条受影响验收标准；命中 [e2e.md](e2e.md) required 条件时增加 E2E；否则按其选择性规则使用最低测试层级 |
| 跨页面或系统级工作流变更 | 按 [e2e.md](e2e.md) 判断业务闭环和风险；命中 required 条件时执行 E2E 和 gstack `/qa` 或 `/qa-only`，否则使用集成测试和代表性冒烟路径 |
| API、事件或共享协议变更  | 契约测试；兼容性测试；调用方影响验证                                                          |
| 数据库或迁移变更         | 在非生产环境执行升级；验证数据；执行回滚或恢复演练                                            |
| 权限或安全边界变更       | 授权成功、拒绝访问、越权尝试和敏感信息泄露检查                                                |
| 新增或升级依赖           | 漏洞扫描；许可证检查；lockfile 一致性检查                                                     |
| 安全或隐私变更           | secret 扫描；SAST；安全审查；隐私变更增加合规审查                                             |
| 外部系统集成变更         | provider 测试环境或 sandbox 的成功、超时、错误和重试路径；mock 只能补充，不能替代真实契约环境 |
| CI/CD 或基础设施变更     | 语法/配置校验；测试环境或 dry-run；回滚步骤验证                                               |
| 性能相关变更             | 固定数据集、固定环境、变更前后相同方法的对比结果                                              |
| R0 文档变更              | 链接、命令、示例和格式检查；工程规范文档增加路由断言和 secret scan；不要求运行代码测试         |

R2/R3 的必需验证无法执行时，任务必须保持 `Blocked`，除非完成第 14 节的例外审批。

### 8.2.1 静态校验职责

静态校验负责可重复、可机器判定的问题，是以下规则的唯一权威执行方：

| 对象               | 静态工具                                                |
|--------------------|---------------------------------------------------------|
| 格式、语法和导入   | formatter、lint                                         |
| 类型和编译         | typecheck、compiler                                     |
| 已编码的安全规则   | secret scan、SAST                                       |
| 依赖               | 包管理器校验、漏洞扫描、许可证扫描、lockfile 一致性检查 |
| 配置和基础设施代码 | schema validator、IaC lint                              |
| SQL 和迁移语法     | SQL/migration lint                                      |
| 模块依赖           | 依赖规则和循环依赖检查                                  |
| 文档               | Markdown、链接、拼写和示例命令检查                      |

静态校验必须对当前待审 commit 或工作树快照对应的 `revisionKey` 执行并生成报告；同一 `revisionKey` 且范围匹配的报告可以复用，修复、失效或受影响范围变化后必须重新执行受影响的静态工具。OCR 只读取以下摘要，不重新执行或模拟静态校验：

```text
工具和版本
命令
待审 commit 或工作树快照
revisionKey
通过、失败和未执行数量
失败项摘要
完整报告路径
```

完整成功日志不得直接输入 OCR。静态校验失败时任务返回 `In Progress`；修复后重新执行受影响的静态工具。静态校验通过后才能进入
OCR。

### 8.4 完成前验证

进入 `Review` 前，必须针对当前验证冻结记录重新执行或复用记录的验证命令，并确认：

- 实际 diff 与任务范围一致；
- 验收标准逐条有证据；
- 必需命令确实执行且结果可追溯；
- 未验证范围、已知失败和环境限制已列出；
- 结论没有超出证据范围。
- `revisionKey` 与当前受审文件内容一致，复用结果的来源报告和附件可读。
- `engineeringRuleFiles` 与当前路由依据一致，`engineeringRuleDigest` 可由 canonical blobs 重算且无未解决冲突。

完成前验证回答“是否有足够证据证明实现满足任务”，不回答“代码是否适合合并”。后者由代码审查决定。
