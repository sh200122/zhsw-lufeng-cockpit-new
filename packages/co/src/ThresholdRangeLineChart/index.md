---
order: 6
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# ThresholdRangeLineChart 阈值区间折线图

单折线 + 渐变面积 + 正常区间双线 + 报警阈值线 + 顶部居中图例，参照 Figma 节点 `1073:4955` 实现。

## 基本用法

<code src="../demo/thresholdRangeLineChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 系列数据 | `{ name, value }[]` | `[]` |
| unit | 数值单位，用于 tooltip | string | `''` |
| color | 折线颜色 | string | `'#16E4FF'` |
| range | 正常区间 | `{ min, max, color?, name? }` | - |
| rangeMin | 正常区间下限 | number | - |
| rangeMax | 正常区间上限 | number | - |
| rangeColor | 正常区间线颜色 | string | `'#4AFF6B'` |
| alarmThreshold | 报警阈值 | `{ value, color?, name? }` | - |
| alarmValue | 报警阈值数值 | number | - |
| alarmColor | 报警阈值线颜色 | string | `'#FF4A4A'` |
| legend | 图例名称 | string[] | `['出水压力', '正常压力范围', '报警阈值']` |
| showLegend | 是否显示图例 | boolean | `true` |
| splitNumber | Y 轴分割段数 | number | `4` |
| yAxisMax | Y 轴最大值 | number | - |
| yAxisMin | Y 轴最小值 | number | `0` |
| showArea | 是否显示面积渐变 | boolean | `true` |
| smooth | 是否平滑曲线 | boolean | `true` |
| lineWidth | 折线宽度 | number | `2` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
