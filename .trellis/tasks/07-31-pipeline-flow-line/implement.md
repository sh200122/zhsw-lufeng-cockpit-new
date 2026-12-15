# Implement: 管线图层改为流动线

## 步骤

1. 新增 `packages/se/src/utils/lineFlowData.js`（WFS 查询 + GeoJSON→flow data）
   - 检查：单测式导出可对样例 GeoJSON 转换出 polyline geometryInfo
2. 新增 `packages/se/src/Map/layers/ConfigLayer/createFlowLineLayer.js` 并替换 ConfigLayer 中全部 LineLayer 引用
   - 检查：import 指向本地工厂；保留各层默认 layers/cql/id/name
3. 新增 `packages/se/src/CSMap/layers/ConfigLayer/createLineFlowLayer.js`，注册全部 LineLayer；调整 `createWmsLayer.js` 不再导出 WaterSupplyLineLayer
   - 检查：CSMap ConfigLayer COMPONENT 含全部 *LineLayer
4. 更新 Map/CSMap `index.md` 说明
5. 预检 + 本地 dev 目视 + journal

## 可并行

- 步骤 2 与 3 在共享工具完成后可并行（本会话串行实现）。

## 工程规范验证

- FlowLineLayer / LineFlowLayer API 对齐 `ol-map/tools-and-effects.md`、`cs-map/effects.md`
