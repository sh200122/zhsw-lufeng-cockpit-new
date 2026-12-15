---
order: 7
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# BarChart 柱状图

渐变柱状图 + 日供水能力参考线 + 顶部图例，参照 Figma 节点 `1073:10461` 实现。

## 基本用法

<code src="../demo/barChart.jsx"></code>

## 双 Y 轴（柱 + 双折线）

左侧 Y 轴展示柱状图，右侧 Y 轴展示两条折线。

<code src="../demo/barChartDualAxis.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 柱状数据 | `{ name, value }[]` | `[]` |
| legend | 图例名称 | string[] | `['取水量', '日供水能力']` |
| yAxisName | 左侧 Y 轴单位，显示在左上角 | string | `''` |
| yAxisNameRight | 右侧 Y 轴单位，传入后启用右侧 Y 轴刻度 | string | `''` |
| unit | 左侧数值单位，用于 tooltip | string | `''` |
| rightUnit | 右侧数值单位，用于 tooltip | string | 同 `unit` |
| color | 柱体 / 参考线颜色 | string[] | `['#009DFF', '#53CB74']` |
| capacity | 日供水能力配置 | `{ value, color?, name?, yAxisIndex?, useRightYAxis? }` | - |
| capacityValue | 日供水能力数值 | number | - |
| lines | 折线配置 | `{ name?, data, color?, yAxisIndex?, useRightYAxis?, smooth?, lineWidth? }[]` | `[]` |
| splitNumber | Y 轴分割段数（双轴时左右轴共用） | number | `4` |
| gridLeft | 绘图区左边距 | number | `4` |
| gridRight | 绘图区右边距 | number | `16` |
| gridTop | 绘图区上边距 | number | `6` |
| gridBottom | 绘图区下边距 | number | `2` |
| containLabel | 是否把轴标签算进 grid；为 `false` 时 `grid*` 为精确边距 | boolean | `true` |
| yAxisMax | 左侧 Y 轴最大值 | number | - |
| yAxisMin | 左侧 Y 轴最小值 | number | `0` |
| rightYAxisMax | 右侧 Y 轴最大值 | number | - |
| rightYAxisMin | 右侧 Y 轴最小值 | number | `0` |
| barWidth | 柱体宽度 | number | `17` |
| showLegend | 是否显示图例 | boolean | `true` |
| xAxisLabelFormatter | X 轴标签格式化函数 | `(value, index) => string` | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
