# 图层组件

## FeatureLayer 矢量要素图层

核心图层，加载和渲染点/线/面数据，支持聚合、分组、标签、弹窗。

```jsx
import { FeatureLayer } from '@vtx/cs-map';

<FeatureLayer
  id="device_layer"
  name="设备点位"
  data={data}
  url="/api/device/list"
  method="POST"
  params={{ areaCode: '3301' }}
  style={{
    type: 'Marker',
    style: { type: 'CommonIcon2', icon: 'YLZ', color: '#119FFB' },
  }}
  renderMode="marker"
  label
  labelField="name"
  template={(feature) => <div>弹窗内容</div>}
  cluster={{ pixelRange: 100, minimumClusterSize: 2 }}
/>
```

### API: FeatureLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 图层标识 | string | - |
| name | 图层名称 | string | - |
| url | 接口地址 | string | - |
| method | 请求方式 | `'GET'`\|`'POST'` | 'GET' |
| params | 请求参数 | object | - |
| data | 业务数据 | object[]\|object | - |
| dataField | 几何字段名 | string | 'geometryInfo' |
| afterGetData | 数据预处理 | (res)=>any | - |
| style | 渲染样式 | object\|(entity)=>object | - |
| renderMode | 渲染模式 | `'marker'`\|`'point'`\|`'clustering'` | 'marker' |
| markerStyle | point模式点样式补充 | object | - |
| labelField | 标签字段 | string | - |
| label | 标签配置 | boolean\|object\|(feature)=>object | - |
| template | 弹窗模板 | (feature)=>ReactNode | - |
| tipTemplate | 提示模板 | (properties)=>ReactNode\|string | - |
| group | 分组过滤 | GroupItem[] | - |
| cluster | 聚合配置 | object | - |
| legend | 图例 | string\|ReactNode | - |
| show | 显示 | boolean | true |
| layerControl | 参与图层控制 | boolean | true |
| viewOnly | 仅展示 | boolean | - |
| zIndex | 层级 | number | - |
| cancelPopup | 禁用弹窗高亮 | boolean | - |
| encrypt | 请求参数加密 | boolean\|object | 继承map |

### renderMode

| 值 | 说明 |
|----|------|
| marker | 按style正常渲染点/线/面 |
| point | 点数据用海量点渲染 |
| clustering | 先按marker渲染再开启聚合 |

### group 分组

| 字段 | 说明 | 类型 |
|------|------|------|
| name | 分组名称 | string |
| key | 分组标识 | string |
| show | 显示 | boolean |
| filter | 过滤函数 | (properties)=>boolean |
| style | 分组样式 | object\|(entity)=>object |
| legend | 分组图例 | string\|ReactNode |

### cluster 聚合

| 字段 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| pixelRange | 聚合像素范围 | number | 100 |
| minimumClusterSize | 最小聚合数 | number | 2 |
| height | 相机高度阈值 | number | - |
| hideTemplate | 聚合点击隐藏弹窗 | boolean | - |
| style | 聚合图标样式 | string\|object\|function | - |

### geometryInfo

```js
{
  type: 'point',          // point | polyline | polygon
  lngLats: '119.0248,25.6389',   // 点格式, 线/面用 ; 分隔
  coordType: 'wgs84',    // wgs84 | bmap | amap
}
```

### 方法

| 方法 | 说明 |
|------|------|
| getMap() | 获取地图实例 |
| getFeatures() | 获取全部要素 |
| getFeatureByFieldValue(field,value) | 按字段查找 |
| getFeaturesBySearch(field,value) | 模糊搜索 |
| setVisible(v) | 显隐控制 |
| setGroup(g) | 更新分组 |
| setRenderMode(m) | 切换渲染模式 |
| loadData(data) | 加载数据 |
| loadUrlData(url,params,method) | 接口加载 |
| loadFeatures(features) | 加载要素 |
| refresh() | 刷新 |
| fitViewByFilter(filter,options) | 按过滤条件定位 |

## GroupLayer 图层分组

```jsx
import { GroupLayer } from '@vtx/cs-map';

<GroupLayer>
  <FeatureLayer id="layer1" data={data1} />
  <FeatureLayer id="layer2" data={data2} />
</GroupLayer>
```

## ImageLayer 图片图层

```jsx
import { ImageLayer } from '@vtx/cs-map';

<ImageLayer
  id="img1"
  name="图片图层"
  url="/geoserver/wms"
  params={{ LAYERS: 'layer_name' }}
  template={(feature) => <div>弹窗</div>}
/>
```

### API: ImageLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 图层标识 | string | - |
| name | 图层名称 | string | - |
| url | 服务地址 | string | - |
| params | 请求参数 | object | - |
| group | 分组过滤 | array | - |
| show | 显示 | boolean | true |
| zIndex | 层级 | number | - |
| encrypt | 加密 | boolean\|object | - |
| legend | 图例 | string\|ReactNode | - |
| layerControl | 图层控制 | boolean | true |
| labelField | 标签字段 | string | - |
| template | 弹窗模板 | ReactNode\|function | - |
| tipTemplate | 提示模板 | (properties)=>ReactNode | - |

### 方法

| 方法 | 说明 |
|------|------|
| getFeatureInfo(event, map) | 获取点击位置信息 |

## ImageWmsLayer WMS图片图层

```jsx
import { ImageWmsLayer } from '@vtx/cs-map';
<ImageWmsLayer url="/geoserver/wms" params={{ LAYERS: 'layer' }} />
```

## DomLayer DOM图层

```jsx
import { DomLayer } from '@vtx/cs-map';
<DomLayer data={domData} />
```
