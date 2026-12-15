---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 管道进度
  path: /gd-progress
  order: 15
---

# GDProgress 管道进度

排名列表 + 水平渐变进度条，参照 Figma 设计稿（`1073:21512`）实现。

## 基本用法

<code src="../demo/gdProgress.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 数据项 | `{ key?, rank?, label, value, theme?, badgeSrc? }[]` | `[]` |
| maxValue | 进度最大值，用于计算进度条长度 | number | `100` |
| chartWidth | 右侧进度区域宽度 | number | `200` |
| listWidth | 左侧列表宽度 | number | `164` |
| rowGap | 行间距 | number | `9` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |

### items.theme

| 值 | 说明 |
| --- | --- |
| red | 第 1 名，红色徽章与进度条 |
| orange | 第 2 名，橙色 |
| yellow | 第 3 名，黄色 |
| blue | 第 4 名及以后，蓝色 |

未传 `theme` 时按 `rank` 自动匹配；未传 `rank` 时按数组顺序从 1 开始编号。
