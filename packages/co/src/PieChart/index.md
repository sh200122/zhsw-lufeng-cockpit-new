---
order: 9
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 2
---

# PieChart 饼图

左侧环形图 + 右侧图例列表，中心展示右侧数据总计，参照 Figma 节点 `1141:9303`、`1141:9266` 实现。

## 基本用法

<code src="../demo/pieChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 图例数据 | `{ name, value, color?, key? }[]` | 示例数据 |
| unit | 数值单位 | ReactNode | `个` |
| totalLabel | 中心总计说明 | ReactNode | `总数(户)` |
| total | 中心总计，默认取 `data` 的 `value` 之和 | number \| string | - |
| precision | 总计小数位 | number | `0` |
| gap | 饼图扇区间隔值 | number | 自动 |
| chartSize | 饼图尺寸 | number | `130` |
| legendWidth | 图例区域宽度 | number \| string | `260` |
| legendScrollCount | 图例最大可见条数，超出后右侧列表滚动 | number | - |
| showTooltip | 是否显示饼图 tooltip | boolean | `true` |
| donutBgSrc | 饼图装饰背景 | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

默认颜色依次为 `#099ffa`、`#0de66e`、`#e5922a`、`#fd6865`。

点击右侧图例项可切换选中状态；取消选中后该项置灰，且对应扇区从饼图中隐藏，中心总计同步减去该项数值。
