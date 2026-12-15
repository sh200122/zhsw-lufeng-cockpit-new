---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# MultiBarLineChart

多柱状图 + 多折线图 + 双 Y 轴。

## 基本用法

<code src="../demo/multiBarLineChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图表数据，支持 key 字段或 `values`/`lineValues` 数组 | object[] | 内置示例 |
| bars | 柱状系列配置 | `{ name?, key?, color?, yAxisIndex?, useRightYAxis?, unit?, barWidth?, opacity? }[]` | 2 个柱状系列 |
| lines | 折线系列配置 | `{ name?, key?, data?, color?, yAxisIndex?, useRightYAxis?, unit?, smooth?, lineWidth?, symbol? }[]` | 2 个右轴折线系列 |
| legend | 系列名称兜底数组 | string[] | 内置示例 |
| barColors | 柱状颜色兜底数组 | string[] | `['#7996ff', '#1cc6ff']` |
| lineColors | 折线颜色兜底数组 | string[] | `['#ffb737', '#1fc678']` |
| yAxisName | 左侧 Y 轴单位标题 | string | `''` |
| yAxisNameRight | 右侧 Y 轴单位标题，传入后启用右轴 | string | `''` |
| unit | 左轴 tooltip 单位 | string | `''` |
| rightUnit | 右轴 tooltip 单位 | string | 同 `unit` |
| yAxisMin / yAxisMax | 左轴最小值 / 最大值 | number | - / - |
| rightYAxisMin / rightYAxisMax | 右轴最小值 / 最大值 | number | - / - |
| splitNumber / rightSplitNumber | 左 / 右轴分割段数 | number | `5` / 同左轴 |
| barWidth | 柱体宽度 | number | `8` |
| barGap | 同类目柱间距 | string | `'20%'` |
| barCategoryGap | 类目间距 | string | `'36%'` |
| showLegend | 是否显示图例 | boolean | `true` |
| xAxisLabelFormatter | X 轴标签格式化 | `(value, index) => string` | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| chartStyle | 自定义 ReactECharts 样式 | CSSProperties | - |

Note: bar gradient rendering supports hex colors. Other valid CSS colors render as flat fills.
