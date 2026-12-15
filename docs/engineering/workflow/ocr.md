# Open Code Review 核心门禁

> 权威入口：`index.md`。本文件只定义 OCR 的公共执行边界、输入和报告；具体审查规则按风险加载 `ocr-rules/`。

## 9. 代码审查门禁

静态校验由 `verification.md` 负责。OCR 只执行语义审查，不得重复 formatter、lint、typecheck、compiler、SAST、secret、漏洞或许可证扫描。

单元测试、集成测试、E2E、dry-run 和性能测试属于验证门禁。OCR 只读取其报告摘要，不得替代执行。

### 9.1 规则加载

| 条件                                 | 必须加载                                     |
|--------------------------------------|----------------------------------------------|
| R1-R3                                | [correctness.md](ocr-rules/correctness.md)   |
| R2-R3                                | [architecture.md](ocr-rules/architecture.md) |
| R3                                   | [risk.md](ocr-rules/risk.md)                 |
| 认证、授权、隐私、凭据或安全边界变更 | [security.md](ocr-rules/security.md)         |

OCR 报告必须分别记录实际加载的 OCR 规则文件，以及按 [standards.md](standards.md) 命中的最小工程规范集合和 `engineeringRuleDigest`。缺少任一命中规则时，审查状态为 `Blocked`。

### 9.2 范围与执行

以下文件不直接交给 OCR：

- 自动生成文件；
- 第三方 vendored 代码；
- 二进制文件；
- 压缩或最小化产物；
- lockfile；
- 仅格式变化且 `git diff --ignore-all-space` 为空的文件。

生成源、manifest 或配置发生变化时，OCR 必须审查生成源、manifest 或配置。

OCR 执行前必须：

1. 确认 `ocr` CLI 可用并执行 `ocr llm test`；
2. 固定 base/head 或单一 commit；
3. 使用 `--audience agent`；
4. 加载索引命中的 OCR 规则文件；
5. 加载 `standards.md` 命中的最小工程规范集合并验证 `engineeringRuleDigest`；
6. 通过 `--background` 提供任务目标、验收标准、风险级别、设计摘要和已知限制；
7. 提供静态校验摘要、验证报告路径和排除文件清单；
8. 确认验证冻结记录以及必需 E2E/QA 语义证据已稳定。

OCR 输入必须最小化，只包含固定 diff、任务摘要、风险级别、验收标准、设计摘要、已加载 OCR 规则、命中的最小工程规范集合、静态校验摘要、动态验证摘要、E2E/QA 报告路径和排除文件清单。禁止因为规范目录存在而输入未命中参考全文，也禁止输入完整成功日志、无关源码、历史报告全文、vendor/generated 内容或任务范围外文件。

OCR 必须按 [verification.md](verification.md) 生成或引用不可变 `freezeId`、`revisionKey`、`ocrKey` 和独立的 `OCR` 收敛链。同一 `ocrKey` 已经产生完整、可读取、规则齐全且无未完成文件的 OCR 报告和原始输出时必须复用，不重复审查。复用记录必须引用来源报告、证明键一致和附件可读，并将 `runReason` 标记为 `Reuse`。

以下情况必须重新执行 OCR：

- base/head 内容或审查文件集合变化并导致 `revisionKey` 改变；仅正式 commit ID 变化且满足证据继承条件时除外；
- 静态校验、动态验证、E2E 或 QA 报告发生影响结论的变化；
- 风险级别、验收标准、设计摘要或加载规则发生变化；
- 工程规范内容、命中集合、路由逻辑或优先级变化，导致 `engineeringRuleDigest` 变化；
- 旧 OCR 报告缺少原始输出、规则记录、排除清单或存在未完成审查文件。

E2E/QA 报告仅执行时间、执行开始时间、执行结束时间、执行时长、五项 E2E 分阶段耗时、附件路径、日志排序或排版变化，且 `evidenceSummaryDigest` 不变时，不得使 OCR 失效。

```text
ocr review --audience agent --background "任务摘要；风险级别；已加载 OCR 规则；验证报告；OCR 禁止事项" --from <base> --to <head>
```

禁止使用未说明范围的默认工作区审查。OCR 运行失败、diff 被截断、文件读取失败或评论无法定位时，必须标记对应文件
`未完成 OCR 审查`。

### 9.3 OCR 禁止事项

**禁止重复静态校验：**

- 不审格式、语法、导入顺序、类型错误和编译错误；
- 不推翻静态工具结果；认为误报时只能提出复核请求并提供代码或规则证据；
- 静态校验失败、未执行或报告未绑定待审 commit 或工作树 `revisionKey` 时，不得给出通过结论。

**禁止扩大范围：**

- 只能审查指定 base/head 或 commit；
- 不审查任务范围外历史代码；直接调用方除外，且必须记录扩展原因和文件范围；
- 不得把排除文件重新加入 OCR 输入。

**禁止替代验证和决策：**

- 不把代码阅读结果当作测试、构建或 dry-run 通过；
- 不决定需求、验收标准、风险级别或架构方案；
- 只能指出实现与 Trellis 任务、spec、设计、计划或验收证据之间的不一致；
- 不接受 Critical 或 Important 风险；
- 不批准或执行 gstack `/ship`。

**禁止修改代码：**

- OCR 始终只读，不得编辑、commit、push、创建 PR 或执行 `/ship`；
- 发现必须一次聚合回写原 Trellis 任务，由实施阶段按收敛轮次处理；
- 修复导致 `revisionKey`、验证结论或 `evidenceSummaryDigest` 变化后，必须重新执行受影响的静态校验、验证和 OCR。

OCR 必须在一次固定 diff 审查中聚合全部发现，禁止按单条发现交替修改和复审。存在 Critical 或 Important 时，实施阶段在独立 `OCR` 收敛链中最多执行一个聚合修复批次；修复改变受审内容时创建引用旧 freeze 的子 freeze，沿用 `convergenceId`，受影响验证通过后只允许一次 `convergenceRound=1` 复审。复审后仍存在 Critical 或 Important 时结论保持 `Changes requested` 并停止自动执行，不得覆盖旧 freeze、创建 round 2 或借用 E2E/QA 的修复预算。Minor 不触发自动修复循环；需求或架构选择不明确时必须返回规划。

**禁止不可靠结论：**

- 缺少上下文或证据时必须标记为开放问题；
- 每个 Critical 或 Important 必须包含文件、行号、影响和代码证据；
- 未发现问题只能表述为“本次 OCR 审查未发现问题”，不得表述为“代码已证明正确”。

### 9.4 审查输入

- base/head、commit 或 PR；
- Trellis 任务和风险判级依据；
- 验收标准；
- R2/R3 的设计和实施文档；
- 变更文件和排除文件；
- 已加载 OCR 规则文件；
- 工程域、路由依据、命中工程规范文件、`engineeringRuleDigest` 和冲突；
- 静态校验摘要与完整报告路径；
- 动态验证和 E2E 报告路径；
- 已知风险和未覆盖范围。

工作区存在无关改动时，必须列出并排除在审查结论之外。

### 9.5 OCR 审查报告

每次 OCR 都必须生成 `reports/ocr-review-<revision-ref>.md`，包括未发现问题的审查。`revision-ref` 在提交前使用 `revisionKey` 短前缀，已有正式提交时可以使用 short commit。`ocr` 原始输出作为附件。

```text
报告状态：Approved / Approved with risks / Changes requested / Blocked / Accepted Exception
执行开始时间：包含时区的 ISO 8601 时间，或 NotStarted
执行结束时间：包含时区的 ISO 8601 时间，或 NotStarted
执行时长：非负整数毫秒，可以附加人类可读值
base/head 或 commit：
freezeId、parentFreezeId、revisionKey 和 ocrKey：
convergenceId、runReason、invalidatedDimensions 和 convergenceRound：
来源报告，如复用：
OCR CLI 版本：
加载的规则文件：
工程域、命中工程规范、engineeringRuleDigest、路由依据和冲突：
静态校验报告路径：
验证和 E2E 报告路径：
审查文件：
排除文件及原因：
未完成审查的文件：

发现的问题：
1. [Critical/Important/Minor] file:line
   问题：
   影响：
   修复要求：
   证据：

开放问题：
- ...

结论：Approved / Approved with risks / Changes requested / Blocked / Accepted Exception
原始 OCR 输出路径：
```

执行开始时间、执行结束时间和执行时长必须遵守 [verification.md](verification.md) 的昂贵门禁时间字段契约；Approved、Approved with risks、Changes requested、失败、超时或取消都必须记录实际执行窗口，启动前 Blocked 或 Accepted Exception 不得伪造执行时间，Reuse 必须沿用并引用来源报告的原始执行时间。

缺少报告、报告未绑定待审 commit 或工作树 `revisionKey`、`ocrKey` 不匹配、原始输出不可读、规则未完整加载或存在未完成审查文件时，不得通过 Review 门禁。经 [governance.md](governance.md) 批准跳过可例外 OCR 时，报告状态必须为 `Accepted Exception` 并引用风险记录、替代证据、失效时间和后续任务，不得伪装为 Approved。

严重度：

- **Critical**：可导致安全漏洞、权限绕过、数据损坏、不可逆错误、生产不可用或错误发布；必须修复，不允许风险接受。
- **Important**：可导致功能错误、契约破坏、验收行为回归或缺少必需测试；默认合并前修复。风险接受必须遵循 `governance.md`。
- **Minor**：不影响正确性和发布安全的可维护性问题，可以进入后续任务。

结论：

- `Blocked`：输入、环境、规则或权限缺失；
- `Changes requested`：存在未解决的 Critical 或 Important；
- `Approved with risks`：不存在 Critical，仅存在 Minor 或已正式接受的 Important；
- `Approved`：不存在未解决的 Critical 或 Important；
- `Accepted Exception`：OCR 未执行或未完整执行，但已满足第 14 节的可例外条件和记录要求；禁止例外项不得使用该状态。

只有 `Approved with risks`、`Approved` 或有效的 `Accepted Exception` 可以通过 Review 门禁。修复 Critical 或 Important 后必须重新验证并复审。
