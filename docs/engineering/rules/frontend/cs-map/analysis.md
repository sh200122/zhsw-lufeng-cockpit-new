# 控件与分析组件

## Navigation 导航控件

罗盘和缩放控件。

```jsx
import { Navigation } from '@vtx/cs-map';

<Navigation />
```

## Tools 工具箱

地图工具集成（测量、鹰眼、全屏等）。

```jsx
import { Tools } from '@vtx/cs-map';

<Tools style={{ left: 12, top: 12 }} />
```

## Legend 图例

```jsx
import { Legend } from '@vtx/cs-map';

<Legend style={{ position: 'absolute', bottom: 20, left: 20 }} />
```

## CircleFly 环绕飞行

相机环绕目标点旋转飞行。

```jsx
import { CircleFly } from '@vtx/cs-map';

<CircleFly
  center={[120.5, 31.2]}
  radius={5000}
  speed={1}
  autoStart
/>
```

## SceneRoam 场景漫游

场景自动漫游。

```jsx
import { SceneRoam } from '@vtx/cs-map';

<SceneRoam
  routes={[
    { position: [120.5, 31.2, 1000], duration: 3 },
    { position: [120.6, 31.3, 800], duration: 2 },
  ]}
  autoPlay
/>
```

## InundateAnalysis 淹没分析

模拟降雨淹没效果。

```jsx
import { InundateAnalysis } from '@vtx/cs-map';

const inundateRef = useRef();

<InundateAnalysis
  ref={inundateRef}
  data={[[120.1,30.1],[120.2,30.1],[120.2,30.2]]}
  setProgress={(p) => console.log('进度', p)}
/>

// 通过 ref 调用：
// inundateRef.current.addPolygon({ min: 0, max: 100, speed: 1, color: '#1890ff' })
// inundateRef.current.onFinish({ min: 0, max: 80 })
// inundateRef.current.onReset()
// inundateRef.current.removePolygon()
```

### API: InundateAnalysis

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| data | 多边形坐标 | number[][] | - |
| setProgress | 进度回调 | (progress)=>void | - |

### ref 方法

| 方法 | 说明 |
|------|------|
| addPolygon({min, max, speed, color}) | 创建淹没面 |
| removePolygon() | 移除淹没面 |
| onFinish(values) | 开始淹没 |
| onReset() | 重置 |
| onProgress(progress) | 手动更新进度 |

## ExcavationAnalysis 开挖分析

挖开地面查看地下管网。

```jsx
import { ExcavationAnalysis } from '@vtx/cs-map';

const excavRef = useRef();

<ExcavationAnalysis
  ref={excavRef}
  sceneId="pipe_tiles"
/>

// 通过 ref 调用：
// excavRef.current.onDraw()      // 开始绘制开挖范围
// excavRef.current.onClear()     // 清除开挖
// excavRef.current.onChange(20)  // 修改开挖深度
```

### API: ExcavationAnalysis

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| sceneId | 联动裁切的3DTiles场景标识 | string | - |

### ref 方法

| 方法 | 说明 |
|------|------|
| onDraw() | 开始绘制开挖区域 |
| onClear() | 清除开挖结果 |
| onChange(value) | 修改开挖深度 |

## SplitScreen 分屏对比

同时展示多个地图视图并同步相机。

```jsx
import { SplitScreen } from '@vtx/cs-map';

<SplitScreen mode="horizontal">
  <SplitScreen.Item createdMap={(map) => console.log('左地图', map)}>
    <CesiumTilesLayer url="/tiles/before/tileset.json" />
  </SplitScreen.Item>
  <SplitScreen.Item>
    <CesiumTilesLayer url="/tiles/after/tileset.json" />
  </SplitScreen.Item>
</SplitScreen>
```

### API: SplitScreen

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| mode | 分屏方向 | string | - |
| style | 外层样式 | object | - |
| children | SplitScreen.Item 子项 | ReactNode | - |

### API: SplitScreen.Item

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| wrapStyle | 单个地图样式 | object | - |
| createdMap | 创建完成回调 | (map)=>void | - |
| children | 地图子组件 | ReactNode | - |
| 其他 | 透传给 Map | object | - |

## SliderScene 滑动场景

滑动对比两个场景。

```jsx
import { SliderScene } from '@vtx/cs-map';

<SliderScene
  leftScene={<CesiumTilesLayer url="/tiles/before/tileset.json" />}
  rightScene={<CesiumTilesLayer url="/tiles/after/tileset.json" />}
/>
```

## Weather 天气效果

```jsx
import { Weather } from '@vtx/cs-map';

<Weather type="rain" intensity={0.5} />
```
