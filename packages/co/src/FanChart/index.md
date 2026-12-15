---
order: 10
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 图表
  path: /chart
  order: 2
---

# FanChart 扇形图

半圆仪表盘 + 标题说明 + 环比/同比信息，参照 Figma 节点 `1141:9340` 实现。

## 基本用法

<code src="../demo/fanChart.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 仪表盘百分比 | number \| string | `75.6` |
| unit | 数值单位 | string | `%` |
| precision | 数值小数位 | number | `1` |
| label | 标题文案 | ReactNode | `上月水费回收率` |
| tip | 帮助提示内容 | ReactNode | - |
| showTip | 是否显示帮助图标 | boolean | `true` |
| tipDom | 自定义帮助图标节点 | ReactNode | - |
| compares | 对比数据 | `{ label, value, trend?, unit?, precision?, key? }[]` | 环比/同比示例 |
| compareUnit | 对比值默认单位 | string | `%` |
| comparePrecision | 对比值默认小数位 | number | `1` |
| theme | 主题色 | `cyan` \| `green` | `cyan` |
| chartWidth | 图表宽度 | number | `128` |
| chartHeight | 图表高度 | number | `64` |
| helpTipSrc | 帮助图标地址 | string | - |
| halfCircleSrc | 底轨图地址 | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

`trend` 支持 `up` / `down`，`down` 时箭头旋转 180°。
