# PRD: 管线图层改为流动线

## 目标

将 `@vtx/se` 中二维 `Map` 与三维 `CSMap` 的全部管线类配置图层（`*LineLayer`）从 GeoServer WMS 栅格线改为流动线效果。

- `Map`：`@vtx/ol-map` 的 `FlowLineLayer`
- `CSMap`：`@vtx/cs-map` 的 `LineFlowLayer`

## 范围

- `packages/se/src/Map/layers/ConfigLayer`：WaterSupply / RawWater / WaterDrain / Rain / Sewage / Confluence / IssueWaterSupply LineLayer
- `packages/se/src/CSMap/layers/ConfigLayer`：同上全部 LineLayer 适配并注册
- 共享 WFS 矢量拉取与 `geometryInfo` 转换工具

## 不在范围

- 点图层、面图层、设施图层
- GeoServer 样式服务端改造
- 按视野分片加载优化（可后续迭代）

## 风险级别与依据

**R2**：修改共享包 `@vtx/se` 的 Map/CSMap 图层运行时行为；用户可见地图渲染变化；跨二维/三维两条验收路径。

## 工程域与规范

- engineeringDomains: `frontend`
- engineeringRuleFiles:
  - `docs/engineering/rules/frontend/index.md`
  - `docs/engineering/rules/frontend/ol-map/index.md`
  - `docs/engineering/rules/frontend/ol-map/tools-and-effects.md`
  - `docs/engineering/rules/frontend/cs-map/index.md`
  - `docs/engineering/rules/frontend/cs-map/effects.md`
- engineeringRuleDigest: `31d6ceb2463b7b28`
- ruleRoutingEvidence: 修改 `packages/se` Map/CSMap；依赖 `@vtx/ol-map` FlowLineLayer、`@vtx/cs-map` LineFlowLayer
- ruleConflicts: 无

## 验收标准

1. 给定配置中心开启 `WaterSupplyLineLayer`，在二维 Map 上管线以流动虚线动画显示，不再是静止 WMS 栅格。
2. 给定同一配置，在三维 CSMap 上管线以 `LineFlowLayer` 流动效果显示。
3. 给定 Rain/Sewage/Confluence/WaterDrain/RawWater/IssueWaterSupply LineLayer 配置，两侧地图均能渲染对应流动线（有数据时）。
4. 给定图层开关关闭对应管线，流动线图层隐藏。
5. 点击管线仍可弹出详情（保留 template/popup 能力；无几何数据时不报错）。

## 受影响模块

- `@vtx/se` Map ConfigLayer、CSMap ConfigLayer
- 驾驶舱使用 `configPath` 自动加载图层的页面（调度/精准营销等）

## 验证命令

- 静态：对改动文件做 lint/语法检查；必要时 `pnpm` 包内相关测试
- 动态：本地 `pnpm run dev` 打开调度页与二维地图页，目视确认流动效果与开关

## 负责人

admin

## 授权

- 任务创建：用户明确同意
- 实施批准：用户明确「创建任务并且实现」
