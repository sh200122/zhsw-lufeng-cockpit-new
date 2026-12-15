# 特效组件

## LineFlowLayer 线流动图层

线条流动动画效果。

```jsx
import { LineFlowLayer } from '@vtx/cs-map';

<LineFlowLayer
  data={lineFlowData}
  style={{ color: '#1890ff', speed: 1, width: 2 }}
/>
```

## RoadLineLayer 道路线图层

带纹理的道路线。

```jsx
import { RoadLineLayer } from '@vtx/cs-map';

<RoadLineLayer
  data={roadData}
  style={{ color: '#FF6700', width: 4, customImage: '/textures/road.png' }}
/>
```

## TrailPolylineLayer 拖尾线图层

动态拖尾线条效果。

```jsx
import { TrailPolylineLayer } from '@vtx/cs-map';

<TrailPolylineLayer
  data={trailData}
  style={{ color: '#18B48E', width: 2 }}
/>
```

## FlyLineLayer 飞线图层

两点间动态飞线。

```jsx
import { FlyLineLayer } from '@vtx/cs-map';

<FlyLineLayer
  data={[
    { from: { lon: 120.2, lat: 30.3 }, to: { lon: 121.5, lat: 31.2 } },
  ]}
  style={{ color: '#08c', speed: 2 }}
/>
```

## FlightLineLayer 航线图层

飞机航线动效。

```jsx
import { FlightLineLayer } from '@vtx/cs-map';

<FlightLineLayer
  data={flightRouteData}
  style={{ color: '#f16f1c' }}
/>
```

## WaterSurfaceLayer 动态水面

流动水面效果。

```jsx
import { WaterSurfaceLayer } from '@vtx/cs-map';

<WaterSurfaceLayer
  data={[{
    geometryInfo: {
      lngLats: '119.0248,25.6389;119.0248,25.7389;119.1248,25.7389',
      coordType: 'wgs84',
    },
  }]}
  color="rgba(0,150,255,0.6)"
  img="/textures/water.png"
  template={(feature) => <div>水面信息</div>}
/>
```

### API: WaterSurfaceLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 业务数据(含geometryInfo) | object[] | - |
| id | 图层标识 | string | - |
| name | 图层名称 | string | - |
| labelField | 标签字段 | string | - |
| template | 弹窗模板 | ReactNode\|function | - |
| tipTemplate | 提示模板 | (properties)=>ReactNode | - |
| img | 水面纹理图片 | string | - |
| color | 水面颜色 | string | - |
| show | 显示 | boolean | true |

## HeatmapLayer 热力图层

```jsx
import { HeatmapLayer } from '@vtx/cs-map';

<HeatmapLayer
  data={heatmapData}
  style={{ radius: 30, opacity: 0.8 }}
/>
```

## GradationLineLayer 渐变线图层

```jsx
import { GradationLineLayer } from '@vtx/cs-map';

<GradationLineLayer
  data={lineData}
  style={{ startColor: '#1890ff', endColor: '#ff6700', width: 3 }}
/>
```

## GifDomLayer GIF DOM图层

```jsx
import { GifDomLayer } from '@vtx/cs-map';

<GifDomLayer data={gifData} />
```

## FenceLayer 围栏图层

```jsx
import { FenceLayer } from '@vtx/cs-map';

<FenceLayer
  data={fenceData}
  style={{ color: '#08c', height: 100 }}
/>
```

## ThreeLineLayer 三维管线图层

自定义管径和纹理的管线。

```jsx
import { ThreeLineLayer } from '@vtx/cs-map';

<ThreeLineLayer
  data={pipeLineData}
  style={{
    radius: 0.5,
    color: '#1890ff',
    customImage: '/textures/pipe.png',
  }}
/>
```

## ThreePointLayer 三维点图层

自定义图片的三维点。

```jsx
import { ThreePointLayer } from '@vtx/cs-map';

<ThreePointLayer
  data={threePointData}
  style={{ image: '/icons/marker.png', size: 32 }}
/>
```
