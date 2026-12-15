# 基础组件

## Map 三维地图容器

Cesium Viewer 的 React 封装，三维地图的根组件。

```jsx
import { Map } from '@vtx/cs-map';

<Map
  tk="天地图token"
  center={[120.5, 31.2]}
  zoom={10}
  height={500}
  viewMode="3D"
  dark
  defaultPitch={-45}
  createdMap={(map, handler) => console.log('地图创建完成', map)}
  onZoom={(info) => console.log('缩放', info)}
  onEvents={{
    layersChange: (layers) => console.log('图层变化', layers),
  }}
>
  {/* 子组件 */}
</Map>
```

### API: Map

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| tk | 天地图 token | string | - |
| width | 宽度 | string\|number | '100%' |
| height | 高度 | string\|number | '100%' |
| center | 初始中心点 [lng, lat] | number[] | - |
| zoom | 初始层级 | number | - |
| minZoom | 最小层级 | number | 0 |
| maxZoom | 最大层级 | number | 22 |
| defaultPitch | 默认俯仰角 | number | -88 |
| dark | 暗色地球底色 | boolean | true |
| baseColor | 地球底色 | string | - |
| baseMapUrl | 自定义底图URL | string | - |
| baseMapStyle | 底图配置 | `{imageryProvider, style}` | `{imageryProvider:'TdtImageryProvider',style:'dark'}` |
| baseMapOptions | 底图附加配置 | object | - |
| viewMode | 视图模式 | `'2D'`\|`'3D'` | '2D' |
| duration | 初始飞行时长(秒) | number | 3 |
| autoView | 自动定位默认视角 | boolean | true |
| hideHighlight | 禁用高亮图层 | boolean | - |
| highlightColor | 高亮颜色 | string | '#f7ff01' |
| wrapDomStyle | 外层容器样式 | object | - |
| mapDomStyle | 地图容器样式 | object | - |
| defaultView | 默认视角配置 | object | - |
| fitViewHeight | fitView默认高度 | number | 5000 |
| encrypt | 全局请求加密 | boolean\|object | - |
| closePopupAutoView | 关闭弹窗回到视角 | boolean | true |
| setLoading | 设置加载状态 | (loading)=>void | - |
| createdMap | 创建完成回调 | (map, handler)=>void | - |
| onCloseTemplateBefore | 关闭弹窗前拦截 | (feature)=>boolean | - |
| onZoom | 缩放回调 | (info)=>void | - |
| onEvents | 地图事件集合 | object | - |
| customEnumText | 自定义文案 | object | - |

### onEvents

| 事件 | 说明 | 类型 |
|------|------|------|
| layersChange | 图层列表变化 | (layers)=>void |
| layersAdd | 图层新增 | (layer)=>void |
| layersRemove | 图层移除 | (layer)=>void |
| layersClear | 图层清空 | ()=>void |
| layersVisible | 图层显隐 | (layer,visible)=>void |
| createdMap | 地图创建完成 | (map, handler)=>void |

### 实例方法

| 方法 | 说明 |
|------|------|
| showTip(content) / hideTip() | 提示显隐 |
| getAllLayers() | 获取所有图层 |
| addLayer(layer) / removeLayer(layer) | 添加/移除图层 |
| clearLayers() | 清空图层和entity |
| getImageryLayers(keys) | 查找影像图层 |
| getLayerByFeature(feature) | 通过要素查找图层 |
| getProperties(feature) | 获取要素属性 |
| getLayerByKey(key) | 按key查图层 |
| getLayerByKeys(keys) | 按keys查多个图层 |
| getVisibleLayersByKeys(keys) | 获取可见图层 |
| showTemplate(feature) / hideTemplate() | 展示/隐藏弹窗 |
| pickDataSourcesFeature(event) | 获取数据源图层图形 |
| pickImageryLayerFeatures(event) | 获取WMS图层图形 |
| fitView(options) | 自适应视图 |
| getMapFeatureInfoByText({type, searchText}) | 模糊搜索 |

---

## useProps Hook

获取地图上下文（与 ol-map 类似）。

```jsx
import { useProps } from '@vtx/cs-map';

const { map } = useProps();
```

---

## Popup 弹窗

```jsx
import { Popup } from '@vtx/cs-map';
<Popup>弹窗内容</Popup>
```

## 事件系统

Map、图层、图元均支持 5 种鼠标事件：

| 事件 | 回调参数 |
|------|----------|
| onClick | (e) |
| onDoubleClick | (e) |
| onMouseEnter | (e) |
| onMouseMove | (e) |
| onMouseLeave | (e) |

图层额外返回 (properties, event)，图元额外返回 (properties)。
