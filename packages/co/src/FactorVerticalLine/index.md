---
order: 4
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 竖线图标指标
  path: /factor-vertical-line
  order: 4
---

# FactorVerticalLine 竖线图标指标

左侧 `ui-Icon` + `ui-Image` 竖线，右侧 `ui-Text` + `ui-NumberFlip` + `ui-Text`，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/factorVerticalLine.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题色 | `blue` | `blue` |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | - |
| iconSrc | 自定义图标地址，优先级高于 icon | string | - |
| iconDom | 自定义图标节点，优先级最高 | ReactNode | - |
| circleBgSrc | 圆形背景图地址 | string | - |
| verticalLineSrc | 竖线图片地址 | string | - |
| dotSrc | 底部圆点图片地址 | string | - |
| dividerSrc | 分隔线图片地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
