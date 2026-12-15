---
order: 2
nav:
  title: 组件
  path: /components
group:
  title: 地图
  path: /map
  order: 20
---

# CSMap 三维调度地图

基于 `@vtx/cs-map`（Cesium）实现的禄丰供水调度 3D 地图，还原 Figma 多层地形底图，图层数据与 `Map` 组件一致，通过 `useGetLayerConfig` + `configPath` 拉取并渲染。

## 基本用法

<code src="../demo/csMap.jsx"></code>

## API

与 `Map` 对齐的图层相关属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| configPath | 前端展示配置路径，传给 `useGetLayerConfig` | string | - |
| autoLoadLayers | 是否自动加载配置图层 | boolean | 有 `configPath` 时为 `true` |
| layerData | 外部传入图层数据，传入后不再请求配置 | array | - |
| processLayerConfig | 图层配置预处理 | `(config) => config` | - |
| onLayerConfigLoaded | 图层配置加载完成回调 | `({ layerConfig, toolsConfig }) => void` | - |
| showModal | 自定义弹窗回调 | `(feature, map, type) => void` | - |
| enableDetailModal | 是否启用内置详情弹窗 | boolean | `true` |
| detailModalPath | 详情 iframe 路径 | string | 项目配置 |

地图基础属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| center | 地图中心 `[lng, lat]` | number[] | `[102.084602, 25.159869]` |
| tk | 天地图 token | string | 项目配置 |
| height / width | 尺寸 | string \| number | `'100%'` |
| disableZoom | 3D 模式下禁用缩放 | boolean | `true` |
| createdMap | 地图实例创建回调 | `(viewer) => void` | - |
| showLabels | 是否展示地图标签（`false` 关闭压力/水厂/监测点 DOM 标注、片区标签及图层自带 label） | boolean | `true` |
| showPressureLabels | 是否展示压力监测点名称标注（需 `showLabels=true`） | boolean | `true` |
| showWaterPlantPressureLabels | 是否展示水厂实时压力标注（需 `showLabels=true`） | boolean | `true` |
| showFacilityMapDotFlowLabels | 是否展示 facilityMapDot 瞬时出水量标注（需 `showLabels=true`） | boolean | `true` |

## 说明

- 业务图层来自配置中心，与 `Map` 相同；管线类已适配为流动线（`LineFlowLayer`）：`WaterSupplyLineLayer`、`RawWaterLineLayer`、`WaterDrainLineLayer`、`RainLineLayer`、`SewageLineLayer`、`ConfluenceLineLayer`、`IssueWaterSupplyLineLayer`。
- 当前 Cesium 图层适配：`FacilityLayer`、上述管线流动图层、`WaterSupplyPointLayer`、`DivisionLayer`、`FeatureLayer`、`ImageLayer` 及分组。

## 导出

- `CSMap` — 主组件
- `setup3DView` / `teardown3DView` — 3D 影像层挂载与卸载
- `CS_MAP_CENTER` / `CS_MAP_TK` — 默认中心与 token
