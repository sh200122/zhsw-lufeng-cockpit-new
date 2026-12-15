---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 地图
  path: /map
  order: 20
---

# Map 地图

基于 `@vtx/ol-map` 的暗色底图封装，默认中心点、缩放级别与天地图 `tk` 已按禄丰供水项目配置。

## 基本用法

<code src="../demo/map.jsx"></code>

## API

| 属性                | 说明                                                | 类型                                     | 默认值                                           |
| ------------------- | --------------------------------------------------- | ---------------------------------------- | ------------------------------------------------ |
| mapCenter           | 地图中心点 `[lng, lat]`                             | number[]                                 | `[102.084602, 25.159869]`                        |
| center              | 地图中心点（`mapCenter` 别名）                      | number[]                                 | -                                                |
| zoom                | 缩放级别                                            | number                                   | `15`                                             |
| tk                  | 天地图 token                                        | string                                   | `1adbb6e47668cb33757cd799548bf1f4`               |
| dark                | 暗色底图                                            | boolean                                  | `true`                                           |
| height              | 地图高度                                            | string \| number                         | `'100%'`                                         |
| width               | 地图宽度                                            | string \| number                         | `'100%'`                                         |
| createdMap          | 地图实例创建回调                                    | `(map) => void`                          | -                                                |
| onCreatedMap        | `createdMap` 别名                                   | `(map) => void`                          | -                                                |
| showTools           | 是否显示工具栏                                      | boolean                                  | `true`                                           |
| showLegend          | 是否显示图例                                        | boolean                                  | `true`                                           |
| layerControl        | 图层工具配置，透传给 `SeLayerControl`；可含 `style`   | object                                   | `{ show: true }`                                 |
| layerSearch         | 搜索工具配置，透传给 `LayerSearch`；可含 `style`      | object                                   | `{ show: true }`                                 |
| layerControlStyle   | 图层工具位置样式                                    | CSSProperties                            | `{ position: 'absolute', top: 10, left: 10, zIndex: 10 }` |
| toolsStyle          | `layerControlStyle` 别名（向后兼容）                | CSSProperties                            | -                                                |
| layerSearchStyle    | 搜索工具位置样式；未传时与图层工具同锚点纵向排列    | CSSProperties                            | -                                                |
| legendStyle         | 图例位置样式                                        | CSSProperties                            | `{ position: 'absolute', bottom: 10, left: 10, zIndex: 10 }` |
| layerControlContainer | 图层工具挂载容器（挂到页面级节点）                | HTMLElement                              | -                                                |
| legendContainer     | 图例挂载容器                                        | HTMLElement                              | -                                                |
| configPath          | 前端展示配置路径，传给 `useGetLayerConfig` 拉取图层 | string                                   | -                                                |
| autoLoadLayers      | 是否自动加载并渲染配置图层                          | boolean                                  | 有 `configPath` 时为 `true`                      |
| layerData           | 外部传入图层数据，传入后不再请求配置                | array                                    | -                                                |
| processLayerConfig  | 图层配置预处理，如替换 legend 图标                  | `(config) => config`                     | -                                                |
| onLayerConfigLoaded | 图层配置加载完成回调                                | `({ layerConfig, toolsConfig }) => void` | -                                                |
| className           | 容器 className                                      | string                                   | -                                                |
| style               | 容器样式                                            | CSSProperties                            | -                                                |

其余属性透传给 `@vtx/ol-map` 的 `Map` 组件。

工具栏默认仅开启图层控制，其余工具（搜索、视图、底图切换、工具箱等）均已关闭。

传入 `configPath`（如 `/MonitorCockpit`）后，组件会通过 `useGetLayerConfig` 请求 `/cloud/jcss-reborn/api/frontDisplayConfig/list` 并自动渲染 `@vtx/ol-map-layer` 的 `Layer`。

前端展示配置中的 `toolsConfig` 也可配置工具位置（优先级低于组件 props）：

- `toolsConfig.layerControl.style` — 图层工具
- `toolsConfig.layerSearch.style` — 搜索工具（传入后独立定位）
- `toolsConfig.legend.style` — 图例

`layerControl` / `layerSearch` 对象上的 `style` 字段与上述 props 等效。

图层相关能力可从 `@vtx/se` 引入：

`Tools`、`Legend`、`FeatureLayer`、`GroupLayer`、`ImageLayer`、`Layer`、`useGetLayerConfig`

管线类配置图层（`WaterSupplyLineLayer`、`RawWaterLineLayer`、`WaterDrainLineLayer`、`RainLineLayer`、`SewageLineLayer`、`ConfluenceLineLayer`、`IssueWaterSupplyLineLayer`）已改为 `@vtx/ol-map` 的 `FlowLineLayer` 流动线，数据来自同名 GeoServer WFS。
