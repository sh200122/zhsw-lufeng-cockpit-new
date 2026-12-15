---
order: 8
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 3
---

# MoreBarChart 多柱柱状图

多系列并排柱状图，参照 Figma 节点 `1415:19796` 实现。通过 `legend` / `colors` / `series` 配置柱体数量与样式。

## 基本用法

<code src="../demo/moreBarChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图表数据 | `{ name, values }[]` | 内置示例数据 |
| series | 系列配置，优先级高于 legend / colors | `{ name?, key?, color? }[]` | - |
| legend | 系列名称 | string[] | `['系列一', '系列二', '系列三']` |
| colors | 柱体颜色 | string[] | `['#249af8', '#1fc678', '#ffb737']` |
| yAxisName | Y 轴名称，显示在左上角 | string | `'Y轴名称(单位)'` |
| unit | 数值单位，用于 tooltip | string | `''` |
| yAxisMax | Y 轴最大值 | number | `100` |
| yAxisMin | Y 轴最小值 | number | `0` |
| splitNumber | Y 轴分割段数 | number | `4` |
| barWidth | 单根柱体宽度 | number | `8` |
| barGap | 同组柱体间距 | string \| number | `'20%'` |
| barCategoryGap | 类目间距 | string \| number | `'36%'` |
| showLegend | 是否显示图例 | boolean | `false` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### 数据格式

每项支持以下字段：

- `name` / `label`：类目名称
- `values: number[]`：多根柱体数值，顺序与 `legend` / `series` 一致
- `bar1` / `bar2` / ... 或 `value1` / `value2` / ...：按序取值

### 自定义系列数量

```text
<MoreBarChart
  legend={['A', 'B']}
  colors={['#249af8', '#1fc678']}
  data={[
    { name: '1月', values: [40, 55] },
    { name: '2月', values: [62, 48] },
  ]}
/>
```

或使用 `series` 指定字段名：

```text
<MoreBarChart
  series={[
    { name: '应收', key: 'receivable', color: '#249af8' },
    { name: '实收', key: 'actual', color: '#1fc678' },
    { name: '差额', key: 'gap', color: '#ffb737' },
  ]}
  data={[
    { name: '1月', receivable: 40, actual: 28, gap: 12 },
  ]}
/>
```
