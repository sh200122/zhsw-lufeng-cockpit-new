---
order: 5
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# ThresholdLineChart 阈值折线图

单折线 + 渐变面积 + 阈值虚线，参照 Figma 节点 `1073:3847` 实现。

## 基本用法

<code src="../demo/thresholdLineChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 系列数据 | `{ name, value }[]` | `[]` |
| yAxisName | Y 轴单位，显示在左上角 | string | `''` |
| legend | 图例名称，如 `['供水量', '阈值']` | string[] | 有阈值时默认 `['供水量', '阈值']` |
| showLegend | 是否显示图例 | boolean | `true` |
| unit | 数值单位，用于 tooltip | string | `''` |
| color | 折线颜色 | string | `'#438EF7'` |
| threshold | 阈值配置 | `{ value, color?, name? }` | - |
| thresholdValue | 阈值数值（`threshold` 的简写） | number | - |
| thresholdColor | 阈值线颜色 | string | `'#FF6B6B'` |
| splitNumber | Y 轴分割段数 | number | `4` |
| yAxisMax | Y 轴最大值 | number | - |
| yAxisMin | Y 轴最小值 | number | `0` |
| showArea | 是否显示面积渐变 | boolean | `true` |
| smooth | 是否平滑曲线 | boolean | `true` |
| lineWidth | 折线宽度 | number | `2` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
