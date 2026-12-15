---
order: 3
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 波浪圆图标指标
  path: /factor-circle-wave
  order: 3
---

# FactorCircleWave 波浪圆图标指标

左侧波浪圆背景 + 图标，右侧指标文字，参照 Figma 设计稿（`1073:5946`）实现。

## 基本用法

<code src="../demo/factorCircleWave.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题色 | `blue` \| `cyan` \| `green` | `green` |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | - |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| waveCircleSrc | 波浪圆背景图地址 | string | - |
| showLabelBg | 是否展示标题平行四边形背景 | boolean | false |
| labelBgSrc | 标题背景图地址 | string | - |
| labelBgWidth | 标题背景宽度 | number | 129 |
| labelBgHeight | 标题背景高度 | number | 36 |
| circleSize | 波浪圆尺寸 | number | `56` |
| iconSize | 图标尺寸 | number | `42` |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
