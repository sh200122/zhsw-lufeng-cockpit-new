# Design: 管线图层改为流动线

## 当前行为

- 各 `*LineLayer` 通过 GeoServer **WMS ImageLayer** 渲染栅格管线。
- `FlowLineLayer` / `LineFlowLayer` 需要带 `geometryInfo`（或 geometry）的矢量数据，不能直接吃 WMS 瓦片。

## 目标行为

- 仍由配置中心 `type: XxxLineLayer` 驱动。
- 运行时改为 WFS 拉取同一 GeoServer 图层矢量，转换为流动线数据后交给：
  - Map → `FlowLineLayer`
  - CSMap → `LineFlowLayer`
- 保留原图层 id / name / zIndex / 默认 cql_filter / viewparams / popup template。

## 边界

- 在范围：全部 LineLayer 适配与注册。
- 不在范围：点/面图层、服务端样式、视野分片。

## 方案

1. 共享工具 `utils/lineFlowData.js`：`buildWfsQuery`、`fetchWfsFlowData`、`geoJsonToFlowData`（用 `fetch`，避免业务 http 拦截器要求 `result===0`）。
2. Map：`createFlowLineLayer(defaults)` 工厂，导出各 LineLayer 组件。
3. CSMap：`createLineFlowLayer(defaults)` 工厂，导出并在 ConfigLayer 注册全部 LineLayer；`createWmsLayer` 中移除 `WaterSupplyLineLayer` WMS 导出（改由流动线工厂提供）。

### 被拒绝方案

- 仅改 GeoServer SLD：无法覆盖前端「流动线」组件要求，且与参照文档不符。
- 仅用水务设施 list API：排水雨污水合流依赖 `zhsw_line` + `cql_filter`，WFS 更能复用现有 params。

## 失败与兼容

- WFS 失败 → 空数组，不抛崩地图。
- 无 geometry 的 feature 跳过。
- 配置中心 type 名不变，调用方无需改配置。

## 验证

- 见 prd 验收标准；本地目视 + 静态检查。

## 工程规范

同 prd：`engineeringRuleDigest=31d6ceb2463b7b28`
