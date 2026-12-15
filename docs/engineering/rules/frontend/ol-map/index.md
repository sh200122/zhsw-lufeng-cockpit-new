# @vtx/ol-map v1.0.174 — 二维地图组件库

基于 OpenLayers 6.15.1 封装的 React 二维地图组件库，提供地图容器、图层、图元、工具等完整能力。

## 安装

```bash
npm install ol@6.15.1
npm install @vtx/ol-map@1.0.174
```

## 引入

```js
import { Map, TileLayer, FeatureLayer, Point, Marker } from '@vtx/ol-map';
```

## 按需加载

```json
{
    "extraBabelPlugins": [
        ["import", { "libraryName": "@vtx/ol-map", "style": "css" }, "@vtx/ol-map"]
    ]
}
```

## 地图上下文

地图组件通过 React Context 传递上下文，子组件可通过 `useProps` Hook 获取当前地图实例。

```js
import { useProps } from '@vtx/ol-map';

const MyComponent = () => {
  const { map, dark, featureLayer } = useProps();
  // map: OpenLayers map 实例
  // dark: 深色模式
  // featureLayer: 当前矢量图层实例
};
```

## 组件层级

```
Map（地图容器 — 必须作为顶层组件）
├── TileLayer（底图瓦片）
├── ImageLayer / WmsLayer（图片/WMS图层）
├── FeatureLayer（矢量要素图层）
│   ├── Point（点）
│   ├── Marker（图标标记）
│   ├── Polyline（线）
│   ├── Polygon（面）
│   └── Circle（圆）
├── GroupLayer（图层分组）
├── HeatmapLayer（热力图）
├── DomLayer（DOM叠加层）
├── Popup / Dom（弹窗/DOM）
├── Tools（工具箱）
└── Legend（图例）
```

## 文档文件

| 文件 | 内容 |
|------|------|
| basic.md | Map, Provider, useProps, Popup, Dom |
| layers.md | FeatureLayer, ImageLayer, TileLayer, WmsLayer, GroupLayer, HeatmapLayer, HighLayer, DomLayer |
| geometry.md | Point, Marker, Polyline, Polygon, Circle |
| tools-and-effects.md | Tools, BufferDraw, FeatureDraw, FlowLineLayer, ArrowFlowLayer, FlyLineLayer, AnalysisLayer, PathLineLayer, PoiSearch, SearchMap, Legend, PathPlayBack |
