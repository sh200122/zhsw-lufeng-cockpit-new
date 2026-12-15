---
order: 4
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# MoreLineChart 双折线面积图

双折线 + 渐变面积 + 顶部图例，参照 Figma 节点 `1073:10379` 实现。

## 基本用法

<code src="../demo/moreLineChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 两条系列数据，每项为 `{ name, value }[]` | `{ name, value }[][]` | `[]` |
| legend | 图例名称 | string[] | `[]` |
| yAxisName | Y 轴单位，显示在左上角 | string | `''` |
| unit | 数值单位，用于 tooltip | string | `''` |
| color | 折线颜色 | string[] | `['#438EF7', '#53CB74']` |
| splitNumber | Y 轴分割段数 | number | `4` |
| yAxisMax | Y 轴最大值 | number | - |
| yAxisMin | Y 轴最小值 | number | - |
| showLegend | 是否显示图例 | boolean | `true` |
| legendPageSize | 图例分页每页数量，超出后显示切换按钮（仅切换图例展示，折线始终全部显示） | number | `3` |
| showArea | 是否显示面积渐变 | boolean | `true` |
| smooth | 是否平滑曲线 | boolean | `true` |
| lineWidth | 折线宽度 | number | `2` |
| symbolSize | 数据点大小 | number | `4` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
