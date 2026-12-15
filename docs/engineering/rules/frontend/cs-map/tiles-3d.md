# 3D Tiles 图层

## CesiumTilesLayer 通用3D Tiles

加载 3D Tiles 模型（建筑、管道、倾斜摄影等）。

```jsx
import { CesiumTilesLayer } from '@vtx/cs-map';

<CesiumTilesLayer
  id="building_tiles"
  name="建筑模型"
  url="/api/tiles/building/tileset.json"
  height={0}
  opacity={1.0}
  flyTo
  labelField="name"
  template={(feature) => <div>建筑: {feature.name}</div>}
  tipTemplate={(props) => `名称: ${props.name}`}
  onSuccess={(tileset) => console.log('加载成功', tileset)}
/>
```

### API: CesiumTilesLayer

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| id | 图层标识 | string | - |
| name | 图层名称 | string | - |
| url | 模型地址 | string | - |
| labelField | 标签字段 | string | - |
| template | 弹窗模板 | ReactNode\|function | - |
| tipTemplate | 提示模板 | (properties)=>ReactNode\|string | - |
| height | 模型抬升高度 | number | - |
| opacity | 透明度 | number | - |
| show | 显示 | boolean | - |
| flyTo | 定位到模型 | boolean\|object | - |
| onSuccess | 加载成功回调 | (tileset)=>void | - |

## BuildingTilesLayer 建筑白模

用于加载建筑白模的3D Tiles图层。

```jsx
import { BuildingTilesLayer } from '@vtx/cs-map';

<BuildingTilesLayer
  url="/api/tiles/building-white/tileset.json"
  flyTo
  onSuccess={(tileset) => console.log('建筑加载完成')}
/>
```

## PipeTilesLayer 管道3D Tiles

用于加载管道3D Tiles模型。

```jsx
import { PipeTilesLayer } from '@vtx/cs-map';

<PipeTilesLayer
  url="/api/tiles/pipe/tileset.json"
  height={0}
  flyTo
/>
```

## 常见搭配

```jsx
<Map center={[120.5, 31.2]} zoom={15} viewMode="3D">
  {/* 建筑白模 */}
  <BuildingTilesLayer
    url="/api/tiles/city/buildings/tileset.json"
    flyTo
  />
  {/* 管道模型 */}
  <PipeTilesLayer
    url="/api/tiles/pipe/network/tileset.json"
  />
  {/* 倾斜摄影 */}
  <CesiumTilesLayer
    url="/api/tiles/drone/tileset.json"
    height={5}
  />
</Map>
```
