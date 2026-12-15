---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# LeakageBarLineChart 漏损柱线图

双柱 + 折线组合图，参照 Figma 节点 `1073:8717` 实现。柱体与折线颜色均可传参。

## 基本用法

<code src="../demo/leakageBarLineChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图表数据 | `{ name, bar1, bar2, line }[]` | 内置示例数据 |
| legend | 系列名称 | string[] | `['漏损量A', '漏损量B', '趋势线']` |
| yAxisName | Y 轴单位，显示在顶部 | string | `(个)` |
| unit | 数值单位，用于 tooltip | string | `''` |
| barColors | 两组柱体颜色 | string[] | `['#FFB737', '#009DFF']` |
| lineColor | 折线颜色 | string | `#12FF7C` |
| yAxisMax | Y 轴最大值 | number | `200` |
| yAxisMin | Y 轴最小值 | number | `0` |
| splitNumber | Y 轴分割段数 | number | `4` |
| barWidth | 柱体宽度 | number | `12` |
| lineWidth | 折线宽度 | number | `2` |
| smooth | 折线是否平滑 | boolean | `true` |
| showLegend | 是否显示图例 | boolean | `false` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### 数据格式

每项支持 `name` / `label` 作为类目名，`bar1` / `bar2` 或 `values: [bar1, bar2]` 作为柱体数值，`line` / `lineValue` 作为折线数值。
