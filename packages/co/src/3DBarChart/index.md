---
order: 11
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 2
---

# 3DBarChart 三维柱状图

堆叠 3D 柱 + 回收率折线，参照 Figma 节点 `1141:9485`（图表）与 `1141:9518`（柱体样式）实现。

## 基本用法

<code src="../demo/threeDBarChart.jsx"></code>

## 单柱模式

单类目或多类目均可使用 `variant="single"`，仅展示蓝色 3D 柱，无折线。

<code src="../demo/threeDBarChartSingle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图表数据 | `{ name, receivable?, actual?, value?, rate? }[]` | 示例数据 |
| variant | 图表模式：`stacked` 堆叠双柱+折线；`single` 单柱无折线 | `'stacked' \| 'single'` | `'stacked'` |
| legend | 图例名称；`single` 模式取第 1 项 | string[] | `['应收水费', '实收水费', '回收率']` |
| colors | 系列颜色 | `{ receivable, actual, rate }` | 绿/蓝/橙 |
| yAxisName | 左侧 Y 轴单位说明（水费） | ReactNode | `(万元)` |
| rateAxisName | 右侧 Y 轴单位说明（回收率） | ReactNode | `(%)` |
| unit | 柱图 tooltip 单位 | string | `万元` |
| rateUnit | 折线 tooltip 单位 | string | `%` |
| yAxisMax | 左侧 Y 轴最大值 | number | `100` |
| yAxisMin | 左侧 Y 轴最小值 | number | `0` |
| yAxisInterval | 左侧 Y 轴刻度间隔；不传时由 ECharts 自动计算 | number | - |
| rateAxisMax | 右侧 Y 轴最大值 | number | `100` |
| rateAxisMin | 右侧 Y 轴最小值 | number | `0` |
| splitNumber | 左侧 Y 轴分段数 | number | `4` |
| rateSplitNumber | 右侧 Y 轴分段数 | number | `4` |
| barWidthRatio | 柱宽占类目带宽比例 | number | `0.28` |
| singleCategoryBarWidthRatio | `single` 模式且仅 1 个类目时的柱宽比例 | number | `0.16` |
| showLegend | 是否显示图例 | boolean | `true` |
| smooth | 折线是否平滑 | boolean | `true` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

`stacked` 模式：柱体为底部 `应收水费` + 顶部 `实收水费` 堆叠的 3D 柱（左侧 Y 轴），折线为 `回收率`（右侧 Y 轴）。

`single` 模式：仅渲染一根蓝色 3D 柱（读取 `actual` 或 `value`），无折线与右侧 Y 轴；单类目时自动收窄柱宽。

## 导出说明

组件导出名称为 `ThreeDBarChart`（`import { ThreeDBarChart } from '@vtx/co'`）。
