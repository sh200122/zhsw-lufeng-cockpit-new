# @vtx/cs-map v1.0.154 — 三维地图组件库

基于 Cesium 1.90.0 封装的 React 三维地图组件库，提供三维场景、图层、图元、特效和分析能力。

## 安装

```bash
npm install cesium@1.90.0
npm install @vtx/cs-map@1.0.154
```

## 引入

```js
import { Map, CesiumTilesLayer, FeatureLayer, Point } from '@vtx/cs-map';
```

## Cesium 环境配置（必须）

### webpack 项目配置

```js
// webpack.config.js
const CESIUM_BASE_URL = 'node_modules/cesium/Build/Cesium/';
const path = require('path');

module.exports = {
  plugins: [
    new webpack.DefinePlugin({ CESIUM_BASE_URL: JSON.stringify('./') }),
    new CopyWebpackPlugin({
      patterns: [
        { from: path.join('node_modules/cesium/Build/Cesium/Workers'), to: 'Workers' },
        { from: path.join('node_modules/cesium/Build/Cesium/Assets'), to: 'Assets' },
        { from: path.join('node_modules/cesium/Build/Cesium/Widgets'), to: 'Widgets' },
        { from: path.join('node_modules/cesium/Build/Cesium/ThirdParty'), to: 'ThirdParty' },
      ],
    }),
  ],
};
```

### HTML 引入 Cesium CSS

```html
<link rel="stylesheet" href="cesium/Widgets/widgets.css">
```

### 按需加载

```json
{
    "extraBabelPlugins": [
        ["import", { "libraryName": "@vtx/cs-map", "style": "css" }, "@vtx/cs-map"]
    ]
}
```

## 组件层级

```
Map（三维地图容器 — Cesium Viewer）
├── CesiumTilesLayer / BuildingTilesLayer / PipeTilesLayer（3D Tiles）
├── FeatureLayer（矢量要素图层）
│   ├── Point / Marker（点/标记）
│   ├── Polyline（线）
│   ├── Polygon（面）
│   ├── Circle（圆）
│   ├── Label（文本标签）
│   ├── Dom（DOM叠加）
│   ├── Wall（墙体）
│   └── Model（3D模型）
├── GroupLayer（图层分组）
├── ImageLayer / ImageWmsLayer（图片/WMS图层）
├── DomLayer（DOM图层）
├── WaterSurfaceLayer（水面）
├── HeatmapLayer（热力图）
├── FlyLineLayer / FlightLineLayer（飞线/航线）
├── 各种特效图层（线流动、渐变线、围栏等）
├── Navigation / Tools / Legend（控件）
└── 分析组件（淹没/开挖/分屏/漫游等）
```

## 文档文件

| 文件 | 内容 |
|------|------|
| basic.md | Map, useProps, Popup |
| layers.md | FeatureLayer, GroupLayer, ImageLayer, ImageWmsLayer, DomLayer |
| geometry.md | Point, Marker, Polyline, Polygon, Circle, Label, Dom, Wall, Model |
| tiles-3d.md | CesiumTilesLayer, BuildingTilesLayer, PipeTilesLayer |
| effects.md | LineFlowLayer, RoadLineLayer, TrailPolylineLayer, FlyLineLayer, FlightLineLayer, WaterSurfaceLayer, HeatmapLayer, GradationLineLayer, GifDomLayer, FenceLayer, ThreeLineLayer, ThreePointLayer |
| analysis.md | Navigation, Tools, Legend, CircleFly, SceneRoam, InundateAnalysis, ExcavationAnalysis, SplitScreen, SliderScene, Weather |
