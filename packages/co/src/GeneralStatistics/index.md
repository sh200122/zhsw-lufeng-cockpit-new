---
order: 8
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用统计
  path: /general-statistics
  order: 8
---

# GeneralStatistics 通用统计

带光晕背景的指标条，含名称、数值、单位，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/generalStatistics.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| bgSrc | 背景图地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
