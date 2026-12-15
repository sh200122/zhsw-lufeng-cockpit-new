# 前端组件库开发文档

公司前端基于 React，使用 4 个自有组件库构建页面。本文档供 AI Agent 在进行前端开发时参考。

## 组件库概览

- **@vtx/components** v3.1.190 — 基础组件库，基于 Ant Design 4.x
- **@vtx/ol-map** v1.0.174 — 二维地图组件库，基于 OpenLayers 6.x
- **@vtx/cs-map** v1.0.154 — 三维地图组件库，基于 Cesium 1.90
- **@vtx/map-icon** v2.0.62 — 地图图标库，基于 Canvas

## 安装

```bash
# 基础组件库
npm install @vtx/components@3.1.190

# 二维地图
npm install ol@6.15.1
npm install @vtx/ol-map@1.0.174

# 三维地图
npm install cesium@1.90.0
npm install @vtx/cs-map@1.0.154

# 地图图标
npm install @vtx/map-icon@2.0.62
```

### Cesium 配置（三维地图必须）

webpack config:
```js
new webpack.DefinePlugin({ CESIUM_BASE_URL: JSON.stringify('./cesium/') }),
new CopyWebpackPlugin({
  patterns: [
    { from: 'node_modules/cesium/Build/Cesium/Workers', to: 'cesium/Workers' },
    { from: 'node_modules/cesium/Build/Cesium/Assets', to: 'cesium/Assets' },
    { from: 'node_modules/cesium/Build/Cesium/Widgets', to: 'cesium/Widgets' },
    { from: 'node_modules/cesium/Build/Cesium/ThirdParty', to: 'cesium/ThirdParty' },
  ],
}),
```

HTML 引入：
```html
<link rel="stylesheet" href="cesium/Widgets/widgets.css">
```

---

## 页面模板

### CRUD 管理页面

```jsx
import React, { useState, useRef } from 'react';
import { VtxPageLayout, VtxSearch, VtxDatagrid, VtxModal, VtxImport, VtxFormLayout } from '@vtx/components';
import { Button, Input, Select, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';

const statusOptions = [];
const formConfig = [];

const MyCrudPage = () => {
  const gridRef = useRef();
  const [modalVisible, setModalVisible] = useState(false);
  const [editRecord, setEditRecord] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);

  const searchItems = [
    { label: '名称', field: 'name', Component: <Input /> },
    { label: '状态', field: 'status', Component: <Select options={statusOptions} /> },
  ];

  const columns = [
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    {
      title: '操作', key: 'action',
      render: (_, record) => (
        <Button type="link" onClick={() => { setEditRecord(record); setModalVisible(true); }}>编辑</Button>
      ),
    },
  ];

  return (
    <VtxPageLayout title="CRUD 示例">
      <VtxSearch config={searchItems} onSearch={(v) => gridRef.current?.fetchData({ query: v })} />
      <div style={{ marginBottom: 16 }}>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditRecord(null); setModalVisible(true); }}>新增</Button>
        <VtxImport style={{ marginLeft: 8 }} url="/api/import" />
      </div>
      <VtxDatagrid ref={gridRef} url="/api/list" columns={columns} rowKey="id" onSelect={(rows) => setSelectedRows(rows)} />
      <VtxModal visible={modalVisible} title={editRecord ? '编辑' : '新增'}
        onCancel={() => setModalVisible(false)}
        onOk={() => { message.success('保存成功'); setModalVisible(false); gridRef.current?.fetchData(); }}>
        <VtxFormLayout config={formConfig} initialValues={editRecord || {}} />
      </VtxModal>
    </VtxPageLayout>
  );
};
```

### 二维地图页面

```jsx
import React from 'react';
import { Map, TileLayer, FeatureLayer, Point, Popup } from '@vtx/ol-map';

const geometryData = [];

const MyOlMapPage = () => (
  <Map center={[120.5, 31.2]} zoom={10}>
    <TileLayer />
    <FeatureLayer
      data={geometryData}
      style={{ icon: { type: 'CommonIcon2', canvasIcon: 'JCD', color: '#1890ff' } }}
    />
    <Popup><div>{/* 弹窗内容 */}</div></Popup>
  </Map>
);
```

### 三维地图页面

```jsx
import React from 'react';
import { Map, CesiumTilesLayer, WaterSurfaceLayer, FlyLineLayer } from '@vtx/cs-map';

const waterData = [];
const flyData = [];

const MyCsMapPage = () => (
  <div style={{ width: '100%', height: '100vh' }}>
    <Map center={[120.5, 31.2]} zoom={15} viewMode="3D" height={500}>
      <CesiumTilesLayer url="/api/tiles/building/tileset.json" />
      <WaterSurfaceLayer data={waterData} color="rgba(0,150,255,0.6)" />
      <FlyLineLayer data={flyData} style={{ color: '#1890ff', speed: 2 }} />
    </Map>
  </div>
);
```

---

## 关键约定

### geometryInfo 数据格式

二维和三维地图统一格式：

```js
const geometryInfo = {
  type: 'FeatureCollection',
  features: [{
    type: 'Feature',
    geometry: { type: 'Point', coordinates: [120.5, 31.2] },
    properties: { name: '站点', status: 'normal', id: 'xxx' },
  }],
};
```

### style 写法

```js
style={{
  icon: { type: 'CommonIcon2', canvasIcon: 'JCD', color: '#1890ff', size: 32 },
  fill: { color: 'rgba(0,150,255,0.3)' },
  stroke: { color: '#0096ff', width: 2 },
  label: { text: '{name}', font: '14px sans-serif', offsetY: -20 },
  radius: 8,
}}
```

三种渲染模式：`Simple`（默认统一）、`UniqueValue`（按字段值）、`ClassBreaks`（按数值区间分级）。

### 坐标

- 二维地图默认 EPSG:4326
- 三维地图统一 WGS84 经纬度
- 内置 BD-09、GCJ-02 转换支持

### 地图图层层级

```
Map
├── TileLayer（底图）
├── ImageLayer / WmsLayer（图片/WMS）
├── FeatureLayer（矢量数据）
│   ├── Point / Marker（点）
│   ├── Polyline（线）
│   ├── Polygon（面）
│   └── Circle（圆）
├── GroupLayer（分组）
├── HeatmapLayer（热力）
├── DomLayer（DOM 叠加）
└── 各种特效图层
```

---

## 组件目录

### @vtx/components（基础组件库）

文档路径：[`react-components/`](./react-components/index.md)

| 组件 | 描述 | 文档 |
|------|------|------|
| VtxPageLayout | 页面布局 | `layout.md` |
| VtxFormLayout | 表单布局 | `layout.md` |
| VtxSearch | 查询布局 | `layout.md` |
| VtxScrollableRow | 横向滚动行 | `layout.md` |
| VtxColorPicker | 颜色选择器 | `data-entry.md` |
| VtxCombogrid | 表格下拉框 | `data-entry.md` |
| VtxDatePicker | 日期选择器 | `data-entry.md` |
| VtxEditor | 富文本编辑器 | `data-entry.md` |
| VtxWangEditor | 富文本编辑器v5 | `data-entry.md` |
| VtxExport | 导出 | `data-entry.md` |
| VtxExportAsync | 异步导出 | `data-entry.md` |
| VtxImport / VtxImport2 | 导入 | `data-entry.md` |
| VtxInput | 输入框 | `data-entry.md` |
| VtxSearchMapInput | 地图搜索输入 | `data-entry.md` |
| VtxSelect | 下拉选择器 | `data-entry.md` |
| VtxSignature | 电子签名 | `data-entry.md` |
| VtxTimePicker | 时间选择器 | `data-entry.md` |
| VtxTreeSelect | 树形选择器 | `data-entry.md` |
| VtxUpload | 文件上传 | `data-entry.md` |
| VtxZtreeSelect | 树形选择器(zTree) | `data-entry.md` |
| VtxDatagrid | 数据表格 | `data-display.md` |
| VtxEllipsisText | 文本溢出省略 | `data-display.md` |
| VtxImage | 图片组件 | `data-display.md` |
| VtxRpsFrame | 报表容器 | `data-display.md` |
| VtxStatisticsColumn | 统计栏 | `data-display.md` |
| VtxTree | 树形控件 | `data-display.md` |
| VtxZtree | 树形控件(zTree) | `data-display.md` |
| VtxSplitPane | 分割面板 | `data-display.md` |
| VtxModal | 对话框 | `feedback.md` |

### @vtx/ol-map（二维地图）

文档路径：[`ol-map/`](./ol-map/index.md)

| 组件 | 描述 | 文档 |
|------|------|------|
| Map | 地图容器 | `basic.md` |
| Provider / useProps | 上下文 | `basic.md` |
| Popup / Dom | 弹窗 / DOM叠加 | `basic.md` |
| FeatureLayer | 要素图层 | `layers.md` |
| ImageLayer | 图片图层 | `layers.md` |
| TileLayer | 瓦片图层 | `layers.md` |
| WmsLayer | WMS图层 | `layers.md` |
| GroupLayer | 图层分组 | `layers.md` |
| HeatmapLayer | 热力图 | `layers.md` |
| HighLayer / DomLayer | 高亮 / DOM图层 | `layers.md` |
| Point / Marker | 点 / 标记 | `geometry.md` |
| Polyline / Polygon | 线 / 面 | `geometry.md` |
| Circle | 圆 | `geometry.md` |
| Tools | 工具箱 | `tools-and-effects.md` |
| BufferDraw | 缓冲区绘制 | `tools-and-effects.md` |
| FeatureDraw | 要素绘制 | `tools-and-effects.md` |
| FlowLineLayer | 流动线 | `tools-and-effects.md` |
| ArrowFlowLayer | 箭头流动 | `tools-and-effects.md` |
| FlyLineLayer | 飞线 | `tools-and-effects.md` |
| AnalysisLayer | 分析图层 | `tools-and-effects.md` |
| PathLineLayer | 路径线 | `tools-and-effects.md` |
| PoiSearch / SearchMap | 搜索 | `tools-and-effects.md` |
| Legend | 图例 | `tools-and-effects.md` |
| PathPlayBack | 轨迹回放 | `tools-and-effects.md` |

### @vtx/cs-map（三维地图）

文档路径：[`cs-map/`](./cs-map/index.md)

| 组件 | 描述 | 文档 |
|------|------|------|
| Map | 三维地图容器 | `basic.md` |
| useProps / Popup | Hook / 弹窗 | `basic.md` |
| FeatureLayer | 要素图层 | `layers.md` |
| GroupLayer | 图层分组 | `layers.md` |
| ImageLayer / ImageWmsLayer | 图片图层 | `layers.md` |
| DomLayer | DOM图层 | `layers.md` |
| Point / Marker | 点 / 标记 | `geometry.md` |
| Polyline / Polygon | 线 / 面 | `geometry.md` |
| Circle / Label / Dom | 圆 / 文本 / DOM | `geometry.md` |
| Wall / Model | 墙体 / 3D模型 | `geometry.md` |
| CesiumTilesLayer | 3D Tiles | `tiles-3d.md` |
| BuildingTilesLayer | 建筑白模 | `tiles-3d.md` |
| PipeTilesLayer | 管道Tiles | `tiles-3d.md` |
| WaterSurfaceLayer | 水面效果 | `effects.md` |
| HeatmapLayer | 热力图 | `effects.md` |
| FlyLineLayer | 飞线 | `effects.md` |
| FlightLineLayer | 航线 | `effects.md` |
| LineFlowLayer | 线流动 | `effects.md` |
| RoadLineLayer | 道路线 | `effects.md` |
| TrailPolylineLayer | 拖尾线 | `effects.md` |
| GradationLineLayer | 渐变线 | `effects.md` |
| GifDomLayer / FenceLayer | GIF DOM / 围栏 | `effects.md` |
| ThreeLineLayer / ThreePointLayer | 三维管/点线 | `effects.md` |
| Navigation / Tools / Legend | 控件 | `analysis.md` |
| CircleFly / SceneRoam | 飞行 / 漫游 | `analysis.md` |
| InundateAnalysis | 淹没分析 | `analysis.md` |
| ExcavationAnalysis | 开挖分析 | `analysis.md` |
| SplitScreen / SliderScene | 分屏 / 滑动 | `analysis.md` |
| Weather | 天气 | `analysis.md` |

### @vtx/map-icon（地图图标库）

文档路径：[`map-icon/`](./map-icon/index.md)

| 导出 | 描述 | 文档 |
|------|------|------|
| MapIcon | 主入口 | `index.md` |
| CommonIcon/CommonIcon2/CommonIcon3 | 图标渲染器 | `icons.md` |
| PointIcon/Icon | 其他渲染器 | `icons.md` |
| Legend | 图例组件 | `icons.md` |
| iconEnum / icon | 枚举 / 图标配置 | `icons.md` |

---

## 事件系统

### ol-map
Map: `(event)` → Layer: `(properties, event)` → Geometry: `(properties)`
onClick / onDoubleClick / onMouseEnter / onMouseMove / onMouseLeave

### cs-map
同上五种事件，Map 额外支持 `onEvents`：`layersChange`、`layersAdd`、`layersRemove`、`layersClear`、`layersVisible`、`createdMap`

## 注意事项

1. 三维地图必须配置 CESIUM_BASE_URL + 复制静态资源 + 引入 widgets.css
2. 图标库 MapIcon 为 Canvas 绘制，返回 dataURL；style 中用 `canvasIcon` 指定图标 key
3. 二维地图默认 EPSG:4326；支持 BD-09/GCJ-02 转换
4. @vtx/components 基于 antd@4.23.0，保持版本兼容
5. 所有组件库依赖 react >= 16.12.0
6. 可按需加载：`babel-plugin-import`
