---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 2
---

# HorizontalBarChart 横向堆叠柱状图

横向堆叠柱状图，含图例、单位说明、分段标签与坐标轴，参照 Figma 节点 `1073:23349` 实现。

## 基本用法

<code src="../demo/horizontalBarChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图表数据 | `{ label, values: number[] }[]` | 示例数据 |
| legend | 图例名称 | string[] | `['图例', '图例', '图例']` |
| colors | 系列颜色 | string[] | 蓝 / 绿 / 橙 |
| unit | 分段标签与 tooltip 单位 | string | `km` |
| axisUnit | 右上角单位说明 | ReactNode | `(单位)` |
| maxValue | X 轴最大值 | number | `100` |
| minValue | X 轴最小值 | number | `0` |
| xAxisData | X 轴刻度 | number[] | `[0, 25, 50, 75, 100]` |
| showLegend | 是否显示图例 | boolean | `true` |
| showAxisUnit | 是否显示单位说明 | boolean | `true` |
| showSegmentLabel | 是否显示柱内标签 | boolean | `true` |
| barWidth | 柱体高度 | number | `11` |
| chartHeight | 图表高度 | number | `308` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

## 导出说明

组件导出名称为 `HorizontalBarChart`（`import { HorizontalBarChart } from '@vtx/co'`）。
