# 工程规范路由

> 权威入口：[index.md](index.md)。本文件是前端、后端及组件级工程规范发现、加载、记录和失效规则的唯一权威来源，不复制规范正文。

## 1. 路由时机与依据

任何仓库变更必须在风险判级和规划前确定工程域，并在范围变化后重新路由。代码走读、影响分析、验证和 OCR 也必须按实际文件范围使用同一命中集合。

路由依据按以下顺序收集，禁止只根据目录名称猜测：

1. 任务目标和计划修改的仓库相对路径；
2. 模块 manifest、lockfile 和构建配置；
3. 源码 imports、依赖声明和实际使用符号；
4. 直接调用方及共享组件依赖。

路由结果必须记录：

```text
engineeringDomains
engineeringRuleFiles
engineeringRuleDigest
ruleRoutingEvidence
ruleConflicts
```

`engineeringRuleFiles` 使用排序后的仓库相对路径。`engineeringRuleDigest` 对该有序集合中的 `{ path, canonicalBlobDigest }` 计算稳定摘要；canonical blob 规则与 [verification.md](verification.md) 一致。时间、绝对路径和报告排版不得参与摘要。

## 2. 前端规范

命中 React、前端页面、浏览器组件或前端 manifest/import 时：

1. 必须加载 [前端规范入口](../rules/frontend/index.md)；
2. 使用 `@vtx/components` 时加载 `react-components/index.md`，并只加载任务实际使用组件对应的文档；
3. 使用 `@vtx/ol-map`、`@vtx/cs-map` 或 `@vtx/map-icon` 时，分别加载对应子目录 `index.md`，并只加载实际使用能力对应的文档；
4. 未命中的组件、地图或图标参考文档不得进入实施或 OCR 输入。

## 3. 后端规范

命中 Java、Spring、Maven/Gradle 后端模块或后端 imports 时：

1. 必须加载 [后端规范入口](../rules/backend/index.md) 和 [后端基础规范](../rules/backend/specification.md)；
2. 只有 manifest、imports、实际使用符号或任务范围命中 VFS-Lite 时，才加载 `vfs-lite-module-guide.md`；
3. 只有实际依赖公司 SDK 模块时，才加载 `sdk-modules-reference.md` 的相关部分；
4. `To fill` 条目不是可执行规范，不得作为已加载规则或审查依据。

## 4. 全栈、未知范围与冲突

- 同时命中前后端时，合并两侧最小规则集合并去重。
- 范围尚不明确时先检查路径、manifest、imports 和依赖；仍无法唯一分类时加载两侧入口，但不得无条件加载全部子文档。
- 规范优先级依次为：目标目录更严格的 `AGENTS.md` 或安全合规规则、`docs/engineering/workflow/`、前后端基础规范、组件/VFS/SDK 参考。
- 不同层级存在真实冲突时，记录文件、条款和影响，任务进入 `Blocked`；AI 不得静默选择或用低层示例覆盖高层门禁。

## 5. 阶段交接与失效

- 规划记录工程域、命中依据、规则文件、digest 和冲突。
- 预检确认命中规则可读、仓库内链接可解析，并确认规则要求的工具链可执行。
- 实施前读取命中规则正文，并核对其与当前代码、manifest 和依赖一致。
- 验证冻结记录命中集合和 `engineeringRuleDigest`；静态工具执行可机器判定的规则。
- OCR 只接收命中的最小工程规范集合，并审查实现与规范的一致性；OCR 不替代静态工具。
- 工程规范内容、命中集合、路由逻辑或优先级变化属于 C3，必须创建子 freeze，重新计算验证范围、E2E 范围、`engineeringRuleDigest` 和 `ocrKey`，并重跑受影响门禁。
