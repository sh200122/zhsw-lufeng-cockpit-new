---
order: 7
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 线统计
  path: /line-statistics
  order: 7
---

# LineStatistics 线统计

左右装饰线 + 指标名称、数值、单位，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/lineStatistics.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| lineSrc | 装饰线图片地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
