# 图元组件

图元需在 FeatureLayer 内部使用。

## Point 点

```jsx
import { FeatureLayer, Point } from '@vtx/cs-map';

<FeatureLayer>
  <Point
    data={[120.264116, 30.200455]}
    style={{ radius: 8, fill: { color: '#1890ff' } }}
    property={{ id: '1', name: '点位' }}
    label
  />
</FeatureLayer>
```

### API: Point

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [lng, lat] | number[] | - |
| style | {radius, fill, stroke, pixelOffset, ellipse} | object | - |
| property | 业务属性 | object | - |
| label | 标签 | boolean\|object | - |

## Marker 图标标记

```jsx
import { FeatureLayer, Marker } from '@vtx/cs-map';

<FeatureLayer>
  <Marker
    data={[120.264116, 30.200455]}
    style={{
      type: 'CommonIcon2',
      icon: 'JCD',
      color: '#1890ff',
      size: 32,
      pixelOffset: { x: 0, y: -10 },
    }}
    property={{ id: '1', name: '标记' }}
  />
</FeatureLayer>
```

### API: Marker

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [lng, lat] | number[] | - |
| style | {type, icon, image, imageColor, color, size, text, mapIcon, width, height, pixelOffset} | object | - |
| property | 业务属性 | object | - |
| label | 标签 | boolean\|object | - |

## Polyline 线

```jsx
<Polyline
  data={[[120.2,30.3],[120.3,30.4],[120.4,30.5]]}
  style={{ stroke: { color: '#08c', width: 3, glowPower: 0.5 } }}
  property={{ id: 'l1' }}
/>
```

### API: Polyline

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [[lng,lat],...] | number[][] | - |
| style | {stroke: {color, opacity, width, glowPower, lineDash}, material} | object | - |
| property | 业务属性 | object | - |

## Polygon 面

```jsx
<Polygon
  data={[[120.1,30.2],[120.2,30.3],[120.3,30.2]]}
  style={{
    fill: { color: 'rgba(0,150,255,0.3)' },
    stroke: { color: '#0096ff', width: 2 },
    height: 100,
    extrudedHeight: 200,
  }}
  property={{ id: 'p1' }}
/>
```

### API: Polygon

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [[lng,lat],...] | number[][] | - |
| position | Cesium坐标数组 | array | - |
| style | {fill, stroke, material, 其他CesiumPolygon属性} | object | - |
| property | 业务属性 | object | - |
| label | 标签 | boolean\|object | - |

## Circle 圆

```jsx
<Circle
  data={[120.264116, 30.200455]}
  style={{ radius: 1000, fill: { color: 'rgba(24,144,255,0.2)' } }}
/>
```

## Label 文本标签

```jsx
import { Label } from '@vtx/cs-map';

<Label
  data={[120.264116, 30.200455]}
  style={{
    text: '站点名称',
    size: 16,
    color: '#333',
    background: '#FFF',
    fontFamily: 'Helvetica',
    offset: [0, -10],
  }}
/>
```

### API: Label

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| text | 文本内容 | string | - |
| size | 字号 | number | 16 |
| color | 文字颜色 | string\|object | - |
| background | 背景色 | string\|object | - |
| fontFamily | 字体 | string | 'Helvetica' |
| align | 垂直对齐 `top`\|`middle`\|`bottom`\|`baseline` | string | 'bottom' |
| justify | 水平对齐 `left`\|`center`\|`right` | string | 'center' |
| offset | 偏移 [x,y] | number\|number[] | - |
| pixelOffset | 像素偏移 | `{x,y}` | - |

## Dom DOM图元

HTML 元素绑定到地理坐标。

```jsx
import { Dom } from '@vtx/cs-map';
<Dom data={[120.264116, 30.200455]}><div>HTML内容</div></Dom>
```

## Wall 墙体图元

垂直拉伸的面，用于建筑轮廓或墙体展示。

```jsx
import { Wall } from '@vtx/cs-map';

<Wall
  data={[[120.1,30.2],[120.2,30.2],[120.2,30.3],[120.1,30.3]]}
  style={{ fill: { color: '#1890ff' }, height: 50 }}
/>
```

## Model 3D模型

加载 glTF/glb 格式的 3D 模型。

```jsx
import { Model } from '@vtx/cs-map';

<Model
  data={[120.264116, 30.200455]}
  model={{
    url: '/models/building.glb',
    scale: 1.0,
    rotate: { heading: 45, pitch: 0, roll: 0 },
  }}
  flyTo
/>
```

### API: Model

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 坐标 [lng, lat] | number[] | - |
| property | 业务属性 | object | - |
| label | 标签 | boolean\|object | - |
| flyTo | 定位到模型 | boolean | - |
| model | 模型配置 | {url, scale, rotate} | - |

### model 配置

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| url | 模型地址 | string | - |
| scale | 缩放 | number | - |
| rotate | 旋转 | {heading, pitch, roll} | - |

## 事件

所有图元支持：onClick, onDoubleClick, onMouseEnter, onMouseMove, onMouseLeave
回调参数：(properties)
