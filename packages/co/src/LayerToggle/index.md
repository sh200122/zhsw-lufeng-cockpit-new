---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图层选择
  path: /layer-toggle
  order: 12
---

# LayerToggle 图层选择

地图图层多选面板，支持供水厂、泵站、管网、压力监测点等图层切换。

## 基本用法

<code src="../demo/layerToggle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | ReactNode | `图层选择` |
| items | 图层项列表 | `{ key, label, icon?, iconType?, iconColor? }[]` | `[]` |
| value | 当前选中 key 列表 | `string[]` | - |
| onChange | 选中变化回调 | `(keys, item) => void` | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

`iconType` 可选：`plant` \| `pump` \| `pumpBlue` \| `pipe` \| `pressure` \| `flowStation` \| `waterQuality` \| `network`。

`iconColor` 可选：当 `iconType` 为 `pipe` 时自定义管线图标颜色（默认 `#79ffb8`）。
