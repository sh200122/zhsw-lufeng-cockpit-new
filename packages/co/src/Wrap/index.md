---
order: 10
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 侧栏容器
  path: /wrap
  order: 10
---

# Wrap 侧栏容器

左右侧内容最外层容器，宽度由内部最大内容撑开（`width: max-content`），高度固定 `600px`。外侧使用 `maskBg.png` 装饰条（20×600），左右边缘使用 `leftMask.png` / `rightMask.png` 渐变蒙版（600×720，自屏幕顶对齐）。

## 基本用法

<code src="../demo/wrap.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| placement | 侧栏位置，影响内部纵向排列 | `left` \| `right` | `left` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |

`children` 为侧栏内容。

左侧从屏外（`-100%`）划入到到位（`0`），右侧从屏外（`100%`）划入到到位，挂载时播放约 0.7s。
