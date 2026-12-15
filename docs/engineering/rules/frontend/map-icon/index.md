# @vtx/map-icon v2.0.62 — 地图图标库

基于 Canvas 的地图图标库，用于在地图上渲染点位图标和图例。

## 安装

```bash
npm install @vtx/map-icon@2.0.62
```

## 引入

```js
import MapIcon from '@vtx/map-icon';
```

或按需加载：

```js
import MapIcon from '@vtx/map-icon/lib/map-icon';
```

## 使用模式

图标库通过 Canvas 绘制图标，返回 dataURL，可直接用作 `<img>` 的 `src`：

```js
const imageUrl = new MapIcon.CommonIcon2({
    canvasIcon: 'SZZ',      // 图标 key
    color: '#119FFB',       // 颜色
    status: 'alarm',        // 状态叠加 (alarm/checked/offlineOrUnchecked)
}).getImgUrl();
```

## 与 FeatureLayer 联动

在 ol-map 或 cs-map 的 FeatureLayer 中使用：

```jsx
<FeatureLayer
  style={{
    type: 'Marker',
    style: {
      type: 'CommonIcon2',    // 对应 MapIcon 的渲染器类名
      canvasIcon: 'JCD',     // 图标 key
      color: '#119FFB',
      size: 32,
    },
  }}
/>
```

## 自定义图标

1. 从 iconfont 获取 SVG 图标
2. 使用 svg2canvas 工具将 SVG 转为 Canvas 绘制代码
3. 在 `public/resources/` 下创建 `ICON_CONFIG.js`，放入 Canvas 代码
4. 在 HTML 中引入该 JS 文件
5. 使用配置的 `canvasIcon` 即可

```js
const imgSrc = new CommonIcon2({canvasIcon: 'XXX', color: '#ff6700'}).getImgUrl();
```

## 图标主题

| 主题 | 常量 | 说明 |
|------|------|------|
| 默认 | `MapIconThemeEnum.Default` | 默认主题 |
| 主题2 | `MapIconThemeEnum.ThemeTwo` | 第二主题 |

## 图标状态

| 状态 | 常量 | 颜色 |
|------|------|------|
| 报警 | `StatusEnum.Alarm` | `#E90F0F` |
| 已检 | `StatusEnum.Checked` | `#52C41A` |
| 离线/未检 | `StatusEnum.OfflineOrUnchecked` | `#999999` |

## 渐变效果

```js
new MapIcon.Icon({
    canvasIcon: 'SZZ',
    color: '#119FFB',
    gradientColor: {
        enabled: true,
        type: 'linear',          // 'linear' | 'radial'
        direction: 'topToBottom',
        startColor: '#FFFFFF',
        endColor: '#119FFB',
    },
}).getImgUrl();
```
