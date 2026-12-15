# 图层组件

## FeatureLayer 矢量要素图层

核心图层组件，用于加载和渲染矢量数据（点/线/面），支持聚合、分组、标签、报警背景、弹窗模板。

```jsx
import { FeatureLayer } from '@vtx/ol-map';

<FeatureLayer
  id="device_layer"
  name="设备点位"
  data={data}
  url="/api/device/list"
  method="POST"
  params={{ areaCode: '3301' }}
  style="YLZ"
  label
  labelField="name"
  template={(feature) => <Popup.Template contentList={...} />}
  cluster={{ show: true, distance: 100, zoomThreshold: 14 }}
/>
```

### API: FeatureLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 图层唯一标识 | string | 必填 |
| name | 图层名称 | string | - |
| show | 显示 | boolean | true |
| layerControl | 加入图层控制 | boolean | true |
| zIndex | 图层层级 | number | - |
| viewOnly | 仅查看模式 | boolean | false |
| cancelPopup | 禁用弹窗 | boolean | false |
| legend | 图例配置 | string\|object | - |
| encrypt | 参数加密 | boolean\|object | 继承map |

### 数据相关

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 业务数据 | object\|object[] | - |
| features | OpenLayers Feature[] | Feature[] | - |
| dataField | 几何信息字段名 | string | 'geometryInfo' |
| url | 接口地址 | string | - |
| method | 请求方式 | string | 'GET' |
| params | 请求参数 | object | - |
| afterGetData | 接口数据预处理 | (res)=>any | - |
| autoRefresh | 自动刷新 | string\|object | - |

### 样式相关

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| style | 主样式 | string\|object\|Function | - |
| otherStyle | 附加样式(光圈/描边等) | Function | - |
| point | 海量点模式 | boolean | false |
| label | 显示标签 | boolean | false |
| labelField | 标签取值字段 | string | - |
| template | 弹窗模板 | (feature)=>ReactNode | - |
| tipTemplate | 提示模板 | (feature)=>ReactNode | - |

### 聚合 cluster

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| show | 开启聚合 | boolean | false |
| distance | 聚合距离 | number | 100 |
| minDistance | 最小聚合距离 | number | 50 |
| zoomThreshold | 取消聚合级别 | number | 14 |
| style | 聚合图标样式 | object | - |
| iconOptions | 聚合文字配置 | object | - |
| field | 按字段分别聚合 | string | - |
| unClusterFunc | 排除聚合的判断 | (feature)=>boolean | - |

### 分组 group

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| name | 分组名 | string | - |
| key | 分组标识 | string | - |
| show | 显示 | boolean | true |
| filter | 过滤函数 | Function\|string | 必填 |
| style | 分组样式 | object\|Function | - |
| otherStyle | 分组附加样式 | Function | - |
| clusterStyle | 分组聚合样式 | object | - |

### 报警背景 alarmBg

| 参数 | 说明 | 类型 |
|------|------|------|
| filter | 过滤函数 | Function |
| image | 背景图片 | string |
| style | DOM样式 | string\|object |

### GeometryInfo 格式

```js
const data = [{
  id: '1',
  name: '点位名称',
  geometryInfo: {
    type: 'point',          // point | polyline | polygon
    lngLats: '119.0248,25.6389',   // 点: "lng,lat" 线/面: "lng,lat;lng,lat;..."
    coordType: 'wgs84',    // wgs84 | bmap | amap
  },
}];
```

### style 写法

```jsx
// 字符串（内置图标）
<FeatureLayer style="YLZ" />

// 对象（Marker样式）
<FeatureLayer style={{
  type: 'Marker',
  style: {
    icon: 'YLZ',
    type: 'CommonIcon2',
    color: '#119FFB',
    scale: 0.8,
  },
}} />

// 函数（动态样式）
<FeatureLayer style={(feature) => ({
  type: 'Marker',
  style: { icon: 'GD', color: feature.values_.status === 'alarm' ? '#ef2929' : '#119FFB' },
})} />

// 渲染模式 Simple
<FeatureLayer style={{
  mode: 'Simple',
  render: { type: 'Marker', style: { icon: 'YLZ', color: '#119FFB' } },
}} />

// 渲染模式 UniqueValue
<FeatureLayer style={{
  mode: 'UniqueValue',
  render: {
    field: 'type',
    render: [
      { value: 1, type: 'Marker', style: { icon: 'YWZ', color: '#04ffdb' } },
      { value: 2, type: 'Marker', style: { icon: 'YLZ', color: '#FF6700' } },
    ],
  },
}} />

// 渲染模式 ClassBreaks
<FeatureLayer style={{
  mode: 'ClassBreaks',
  render: {
    field: 'value',
    render: [
      { value: [0, 10], type: 'Marker', style: { icon: 'YWZ', color: '#04ffdb' } },
      { value: [11, 20], type: 'Marker', style: { icon: 'YLZ', color: '#FF6700' } },
    ],
  },
}} />
```

### 方法

| 方法 | 说明 |
|------|------|
| refresh() | 重新请求并刷新 |
| loadData(data) | 重新加载数据 |
| loadUrlData(url, params, method) | 通过接口加载 |
| loadFeatures(features) | 加载 Feature[] |
| getFeatures() | 获取全部要素 |
| getFeatureByFieldValue(field, value) | 按字段查找 |
| getMap() | 获取地图实例 |
| setGroup(group) | 动态更新分组 |
| setShow(visible) | 显隐控制 |

---

## ImageLayer 图片图层

用于加载 WMS 图像图层，支持点击查询、分组控制、图层内搜索。

```jsx
import { ImageLayer } from '@vtx/ol-map';

<ImageLayer
  id="wms_layer"
  name="WMS图层"
  url="/geoserver/wms"
  params={{ LAYERS: 'my_layer', FORMAT: 'image/png' }}
  template={(feature) => <Popup.Template contentList={...} />}
/>
```

### API: ImageLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 图层标识 | string | 必填 |
| name | 图层名称 | string | 必填 |
| url | 服务地址 | string | - |
| params | 请求参数 | object | - |
| group | 分组配置 | array | - |
| viewOnly | 仅查看 | boolean | - |
| labelField | 标签字段 | string | - |
| template | 弹窗模板 | ReactNode | - |
| encrypt | 参数加密 | boolean\|object | - |

### 方法

| 方法 | 说明 |
|------|------|
| getFeatureInfo(event, map) | 获取点击位置图形信息 |

---

## TileLayer 瓦片图层

加载 WMTS、XYZ 等瓦片服务。

```jsx
import { TileLayer } from '@vtx/ol-map';

// XYZ 瓦片
<TileLayer url="https://map.example.com/{z}/{x}/{y}.png" type="XYZ" />

// WMTS
<TileLayer
  type="WMTS"
  sourceOptions={{
    url: 'https://.../WMTS',
    layer: 'layer_name',
    matrixSet: 'EPSG:3857',
    format: 'image/png',
  }}
/>
```

### API: TileLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| url | 服务地址 | string | - |
| type | 类型 | `WMTS`\|`XYZ` | - |
| sourceOptions | 数据源配置 | object | - |

---

## WmsLayer WMS 服务图层

```jsx
import { WmsLayer } from '@vtx/ol-map';

<WmsLayer
  id="wms1"
  url="/geoserver/wms"
  params={{ LAYERS: 'my_layer', FORMAT: 'image/png' }}
/>
```

---

## GroupLayer 图层分组

管理子图层集合，统一控制显隐和层级。

```jsx
import { GroupLayer } from '@vtx/ol-map';

<GroupLayer name="业务图层组">
  <FeatureLayer id="layer1" data={data1} style="YLZ" />
  <FeatureLayer id="layer2" data={data2} style="GD" />
</GroupLayer>
```

---

## HeatmapLayer 热力图层

```jsx
import { HeatmapLayer } from '@vtx/ol-map';

<HeatmapLayer
  url="/api/heatmap"
  data={data}
  blur={15}
  radius={20}
  weight={1}
/>
```

### API: HeatmapLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| url | 数据接口 | string | - |
| data | 业务数据 | object[] | - |
| blur | 模糊半径 | number | 15 |
| radius | 影响半径 | number | 20 |
| weight | 权重 | number\|string\|function | 1 |

---

## HighLayer 高亮图层

悬停或选中时高亮要素。

```jsx
import { HighLayer } from '@vtx/ol-map';
<HighLayer color="#f7ff01" />
```

---

## DomLayer DOM 图层

HTML DOM 绑定地理坐标。

```jsx
import { DomLayer } from '@vtx/ol-map';

<DomLayer data={domData} />
```
