# 图元组件

图元组件需在 FeatureLayer 内部使用，用于渲染单个图形。

## Point 点

```jsx
import { FeatureLayer, Point } from '@vtx/ol-map';

<FeatureLayer>
  <Point
    data={[120.264116, 30.200455]}
    style={{ radius: 8, fill: { color: '#1890ff' } }}
    property={{ id: '1', name: '点位1' }}
  />
</FeatureLayer>
```

### API: Point

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [lng, lat] | number[] | - |
| style | 点样式 {radius, fill, stroke} | object | - |
| property | 业务属性 | object | - |

---

## Marker 标记

带图标的标记图元，支持内置图标和自定义图片。

```jsx
import { FeatureLayer, Marker } from '@vtx/ol-map';

<FeatureLayer>
  <Marker
    data={[120.264116, 30.200455]}
    style={{
      icon: {
        type: 'CommonIcon2',
        canvasIcon: 'JCD',
        color: '#1890ff',
        scale: 0.8,
        anchor: [0.5, 1],
      },
    }}
    property={{ id: '1', name: '标记1' }}
  />
</FeatureLayer>
```

### API: Marker

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [lng, lat] | number[] | - |
| style | {icon: {type, canvasIcon, color, scale, anchor, image}} | object | - |
| property | 业务属性 | object | - |

---

## Polyline 线

```jsx
import { FeatureLayer, Polyline } from '@vtx/ol-map';

<FeatureLayer>
  <Polyline
    data={[[120.2, 30.3], [120.3, 30.4], [120.4, 30.5]]}
    style={{ stroke: { color: '#08c', width: 3, type: 'dashed' } }}
    property={{ id: 'l1', name: '管线1' }}
  />
</FeatureLayer>
```

### API: Polyline

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [[lng,lat],...] | number[][] | - |
| style | {stroke: {color, width, opacity, type}} | object | - |
| property | 业务属性 | object | - |

---

## Polygon 面

```jsx
import { FeatureLayer, Polygon } from '@vtx/ol-map';

<FeatureLayer>
  <Polygon
    data={[[[120.1,30.2],[120.2,30.3],[120.3,30.2],[120.1,30.2]]]}
    style={{
      fill: { color: 'rgba(0,150,255,0.3)' },
      stroke: { color: '#0096ff', width: 2 },
    }}
    property={{ id: 'p1', name: '区域1' }}
  />
</FeatureLayer>
```

### API: Polygon

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 面坐标 [[[lng,lat],...]] | number[][][] | - |
| style | {fill, stroke} | object | - |
| property | 业务属性 | object | - |

---

## Circle 圆

```jsx
import { FeatureLayer, Circle } from '@vtx/ol-map';

<FeatureLayer>
  <Circle
    data={[120.264116, 30.200455]}
    style={{
      radius: 1000,
      fill: { color: 'rgba(24,144,255,0.2)' },
      stroke: { color: '#1890ff', width: 2 },
    }}
  />
</FeatureLayer>
```

### API: Circle

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 圆心 [lng, lat] | number[] | - |
| style | {radius, fill, stroke} | object | - |
| property | 业务属性 | object | - |

---

## 事件

所有图元（Point, Marker, Polyline, Polygon, Circle）支持：

| 事件 | 回调参数 |
|------|----------|
| onClick | (properties) |
| onDoubleClick | (properties) |
| onMouseEnter | (properties) |
| onMouseMove | (properties) |
| onMouseLeave | (properties) |

## 渲染器样式参考

### icon（Marker 使用）

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| image | 图片 URL 或生成函数 | string\|Function | - |
| opacity | 透明度 0-1 | number | 1 |
| scale | 缩放 | number | 1 |

### fill（Point/Polygon/Circle 使用）

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| color | 颜色 | string | #2491fc |
| opacity | 透明度 0-1 | number | 1 |

### stroke（Polyline/Polygon/Circle 使用）

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| color | 颜色 | string | #2491fc |
| opacity | 透明度 0-1 | number | 1 |
| width | 宽度 | number | 4 |
| type | 类型 `dashed` | string | - |

### label

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| text | 文本内容 | string | - |
| font | 字体 | string | - |
| color | 颜色 | string | - |
| offsetY | Y轴偏移 | number | - |
