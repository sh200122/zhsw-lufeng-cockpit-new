---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 点位信息
  path: /point-info
  order: 15
---

# PointInfoCard 点位信息卡片

压力点等信息卡片，顶部图标 + 标题，底部四列指标，参照 Figma 节点 `198:21801`（组 `198:21800`）实现。

## 基本用法

<code src="../demo/pointInfoCard.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 点位名称 | ReactNode | - |
| name | 点位名称（`title` 别名） | ReactNode | - |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | - |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| iconWidth | 图标宽度 | number | `16` |
| iconHeight | 图标高度 | number | `16` |
| items | 指标列 | `{ key?, label, value, unit?, valueTheme?, dividerTheme?, dividerSrc? }[]` | 见 demo |
| cardBgSrc | 卡片背景图地址 | string | - |
| headerBgSrc | 头部背景图地址 | string | - |
| iconFrameSrc | 图标外框图地址 | string | - |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |

`valueTheme` / `dividerTheme` 可选：`blue` \| `red` \| `green` \| `cyan`。
