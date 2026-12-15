# 清理 CRLF 噪声并忽略本地 pnpm 缓存目录

## Goal

消除工作区中约 1327 个仅换行符（LF→CRLF）的虚假 diff，并将本地 pnpm 缓存目录排除出 git 跟踪，使 `git status` 恢复干净可用。

## Scope

- 用 `git restore .` 将已跟踪文件恢复为 HEAD 中的 LF 内容（已确认无实质内容差异）。
- 在根目录 `.gitignore` 增加 `.pnpm-store/` 与 `.tools/`。

## Out of Scope

- 不删除 `.pnpm-store/`、`.tools/` 目录内容。
- 不修改业务源码、构建配置、依赖 lockfile。
- 不提交（除非用户在 Phase 3.4 另行确认）。
- 不配置全局 `core.autocrlf` / 不新增 `.gitattributes` eol 规则（可后续单独任务）。

## Risk

- 级别：R0
- 依据：仅工作区还原与 `.gitignore` 元数据；不影响运行时、公共契约或持久化。
- 规模：轻量改动，PRD-only。

## Engineering routing

- engineeringDomains: `repo-meta`（仅根 `.gitignore`）
- engineeringRuleFiles: （无产品前后端规范命中）
- engineeringRuleDigest: `na-empty-product-rules`
- ruleRoutingEvidence: 目标路径仅为 `.gitignore`；不涉及前端/后端 manifest、imports 或组件
- ruleConflicts: none

## Acceptance Criteria

- [x] 给定当前工作区，执行 `git restore .` 后，`git diff --shortstat` 在忽略 `.gitignore` 预期改动外无 CRLF 批量 diff；`git diff --ignore-cr-at-eol` 为空或仅含 `.gitignore`。
- [x] 给定更新后的 `.gitignore`，`git check-ignore -v .pnpm-store .tools` 显示两条均被忽略。
- [x] `git status --porcelain` 不再列出 `.pnpm-store/`、`.tools/` 下的未跟踪文件；未跟踪噪声显著下降。
- [x] 不删除 `.pnpm-store/` 与 `.tools/` 目录（目录仍存在于磁盘）。

## Verification

- `git restore .`
- `git check-ignore -v .pnpm-store .tools`
- `git status --porcelain | wc -l`
- `git diff -- .gitignore`
- `test -d .pnpm-store && test -d .tools`

## Notes

- 用户已同意创建任务、按“恢复换行符 + 只忽略不删除”实施。
- 实施批准来源：用户回复「同意 只忽略」（针对既定方案步骤 1、2）。
