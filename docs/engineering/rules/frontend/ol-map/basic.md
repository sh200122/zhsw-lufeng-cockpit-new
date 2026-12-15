# 基础组件

## Map 地图容器

基础地图容器，承载全部图层、图元和工具。

```jsx
import { Map, TileLayer } from '@vtx/ol-map';

<Map
  tk="天地图token"
  center={[120.5, 31.2]}
  zoom={10}
  minZoom={3}
  maxZoom={18}
  dark={false}
  style="vec"
  createdMap={(map) => console.log('地图创建完成', map)}
  onZoom={(zoom) => console.log('缩放至', zoom)}
>
  <TileLayer />
</Map>
```

### API: Map

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| tk | 天地图 token | string | - |
| width | 地图宽度 | string\|number | '100%' |
| height | 地图高度 | string\|number | '100%' |
| center | 中心点 [lng, lat] | number[] | - |
| zoom | 层级 | number | - |
| minZoom | 最小层级 | number | - |
| maxZoom | 最大层级 | number | - |
| dark | 暗色滤镜 | boolean | false |
| style | 天地图风格 `vec`\|`img` | string | 'vec' |
| createdMap | 创建完成回调 | (map)=>void | - |
| onZoom | 缩放回调 | (zoom)=>void | - |
| baseMapStyle | 底图配置 | `{imageryProvider, style}` | 天地图矢量 |
| customBaseLayers | 自定义底图 | `()=>Layer[]` | - |
| customEnumText | 自定义文案 | object | - |

### Map 实例方法

| 方法 | 说明 |
|------|------|
| setMapStyle(style) | 设置底图风格 |
| changeBaseLayer(config) | 切换底图 |
| setHighlightFeature(f) | 设置高亮 |
| clearHighlightFeature() | 清除高亮 |
| getLayerByKey(key) | 按 key 查找图层 |
| getVisibleLayersByKeys(keys) | 查找可见图层 |
| getLayerByFeature(f) | 通过图形查图层 |
| showTip(content) / hideTip() | 提示显隐 |
| showModal(params) / hideModal() | 弹窗显隐 |
| showTemplate(feature) / hideTemplate() | 图形弹窗 |
| fitView(e, options) | 自适应视图 |
| setLabelVisible(v) | 标签显隐 |
| setClusterVisible(v) | 聚合显隐 |
| setPointVisible(v) | 海量点显隐 |
| poiSearch(params) | POI 查询 |
| getMapFeatureInfoByText(text) | 关键字搜索图形 |

### map.layers 方法

| 方法 | 说明 |
|------|------|
| setShowByKeys(keys) | 独显指定图层 |
| setHideByKeys(keys) | 独隐指定图层 |
| getShowKeys() | 获取可见图层keys |
| getImageLayers(keys) | 获取 ImageLayer |
| getFeatureLayers(keys) | 获取 FeatureLayer |

### map.layers.on 事件

| 事件 | 说明 |
|------|------|
| change | 图层增删 |
| add / remove | 图层添加/移除 |
| clear | 图层清空 |

### 自定义底图

```jsx
<Map
  customBaseLayers={() => [
    new TileLayer({
      source: new XYZ({ url: 'https://.../{z}/{x}/{y}.png' }),
    }),
  ]}
/>
```

---

## useProps 上下文 Hook

在 Map 子组件中获取地图上下文。

```jsx
import { useProps } from '@vtx/ol-map';

const ResetButton = () => {
  const { map } = useProps();
  return <button onClick={() => map.getView().setCenter([120, 30])}>复位</button>;
};
```

### 返回值

| 返回值 | 说明 |
|--------|------|
| map | OpenLayers 地图实例 |
| TextEnum | 当前文案枚举 |
| dark | 深色模式标志 |
| showModal | 展示业务弹窗方法 |
| onPopupClick | 弹窗操作回调 |
| featureLayer | 当前矢量图层实例 |
| groupLayer | 当前图层组实例 |

---

## Popup 弹窗

地图气泡弹窗，支持标题、信息列表、底部操作区。

```jsx
import { Popup } from '@vtx/ol-map';

<Popup title="设备详情" onClose={() => setVisible(false)}>
  <Popup.Template
    column={2}
    contentList={[
      { label: '名称', value: '一号泵站' },
      { label: '状态', value: '运行中' },
    ]}
    detail={{ show: true, onClick: () => goDetail() }}
    footerList={[
      { label: '导航', onClick: () => navigate() },
    ]}
  />
</Popup>
```

### API: Popup

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 标题 | ReactNode | - |
| onClose | 关闭回调 | ()=>void | - |
| children | 内容 | ReactNode | - |

### API: Popup.Template

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| loading | 加载状态 | boolean | false |
| contentList | 信息项列表 | PopupContentItem[] | - |
| content | 自定义内容 | ReactNode | - |
| gutter | 栅格间距 | number\|[number,number] | [5,5] |
| column | 列数 | number | 1 |
| width | 宽度 | number | - |
| footerList | 底部按钮 | PopupFooterItem[] | - |
| footer | 自定义底部 | ReactNode | - |
| detail | 详情按钮 | `{show, onClick}` | - |

### PopupContentItem

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| label | 标签 | ReactNode | - |
| value | 值 | ReactNode | - |
| unit | 单位 | ReactNode | - |
| span | 栅格占位 | number | 24/column |
| onAlarm | 告警色 | boolean | false |
| onClick | 点击回调 | ()=>void | - |

### PopupFooterItem

| 参数 | 说明 | 类型 |
|------|------|------|
| label | 按钮文字 | ReactNode |
| icon | 按钮图标 | ReactNode |
| onClick | 点击回调 | ()=>void |

---

## Dom DOM 叠加层

在固定像素位置渲染 HTML 内容。

```jsx
import { Dom } from '@vtx/ol-map';

<Dom>
  <div style={{ background: 'white', padding: 8 }}>
    自定义叠加内容
  </div>
</Dom>
```
