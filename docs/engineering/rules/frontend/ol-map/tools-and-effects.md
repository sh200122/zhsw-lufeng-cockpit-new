# 工具与特效组件

## Tools 工具栏

地图工具栏，集成搜索、刷新、测量、视图控制、底图切换、图层控制等。

```jsx
import { Tools } from '@vtx/ol-map';

<Tools
  style={{ left: 12, top: 12 }}
  search={{ show: true }}
  refresh={{ show: true, callback: () => fetchData() }}
  fullscreen={{ show: true }}
  toolbox={{
    show: true,
    measureDistance: { show: false },
    measureArea: { show: false },
  }}
  view={{ show: true }}
  baseMapSwitch={{ show: false }}
  layerControl={{ show: true, type: 'popover' }}
/>
```

### API: Tools

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| style | 容器样式 | object | {left:12,top:12} |
| hideBtn | 隐藏展开/收起按钮 | boolean | false |
| search | 搜索控件 | `{show:bool}` | {show:true} |
| refresh | 刷新控件 | `{show:bool, callback:fn}` | {show:true} |
| fullscreen | 全屏控件 | `{show:bool}` | {show:true} |
| toolbox | 工具箱控件 | object | {show:true} |
| view | 视图控件 | `{show:bool}` | {show:true} |
| analysis | 分析控件 | `{show:bool}` | {show:true} |
| baseMapSwitch | 底图切换 | `{show:bool}` | {show:false} |
| layerControl | 图层控制 | `{show:bool, showAll?:bool, type?:'popover'}` | {show:true} |
| children | 自定义内容 | ReactNode | - |

---

## FeatureDraw 要素绘制

提供点/线/面图形绘制能力。

```jsx
import { FeatureDraw } from '@vtx/ol-map';

<FeatureDraw
  drawType="Polygon"
  onDrawEnd={(feature) => console.log('绘制完成', feature)}
  mode="edit"
/>
```

---

## BufferDraw 缓冲区绘制

```jsx
import { BufferDraw } from '@vtx/ol-map';

<BufferDraw
  radius={500}
  onDrawEnd={(bufferFeature) => console.log('缓冲区', bufferFeature)}
/>
```

---

## FlowLineLayer 流动线图层

```jsx
import { FlowLineLayer } from '@vtx/ol-map';

<FlowLineLayer
  data={flowData}
  style={{ color: '#1890ff', speed: 1, width: 2 }}
/>
```

---

## ArrowFlowLayer 箭头流动图层

```jsx
import { ArrowFlowLayer } from '@vtx/ol-map';

<ArrowFlowLayer
  data={arrowFlowData}
  style={{ color: '#1890ff', arrowSize: 10 }}
/>
```

---

## FlyLineLayer 飞线图层

两点间动态飞线效果。

```jsx
import { FlyLineLayer } from '@vtx/ol-map';

<FlyLineLayer
  data={[
    { from: [120.2, 30.3], to: [121.5, 31.2] },
  ]}
  style={{ color: '#08c', speed: 2, curvature: 0.5 }}
/>
```

---

## AnalysisLayer 分析图层

```jsx
import { AnalysisLayer } from '@vtx/ol-map';
<AnalysisLayer data={analysisData} />
```

---

## PathLineLayer 路径线图层

```jsx
import { PathLineLayer } from '@vtx/ol-map';
<PathLineLayer data={pathData} style={{ color: '#08c' }} />
```

---

## PoiSearch POI搜索

```jsx
import { PoiSearch } from '@vtx/ol-map';

<PoiSearch
  onSelect={(item) => console.log('选中', item)}
  placeholder="搜索地点"
/>
```

---

## SearchMap 地图搜索弹窗

```jsx
import { SearchMap } from '@vtx/ol-map';

<SearchMap
  visible={visible}
  onSelect={(location) => setCenter(location)}
  onCancel={() => setVisible(false)}
/>
```

---

## Legend 图例

根据可见图层的配置自动生成图例。

```jsx
import { Legend } from '@vtx/ol-map';

<Legend
  style={{ position: 'absolute', bottom: 20, left: 20 }}
  column={2}
  extra={<span>图例</span>}
/>
```

### API: Legend

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| style | 容器样式 | object | - |
| className | 容器类名 | string | - |
| extra | 标题区域额外内容 | ReactNode | - |
| content | 底部附加内容 | ReactNode | - |
| contentRender | 自定义渲染 | (data)=>ReactNode | - |
| column | 列数 | number | - |
| columLength | 每列展示数量 | number | - |
| children | 自定义子内容 | ReactNode | - |

---

## PathPlayBack 轨迹回放

```jsx
import { PathPlayBack } from '@vtx/ol-map';

<PathPlayBack
  data={trackData}
  speed={1}
  onPlayEnd={() => console.log('回放结束')}
/>
```
