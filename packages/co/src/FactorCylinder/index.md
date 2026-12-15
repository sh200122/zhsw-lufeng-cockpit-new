---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 圆柱背景图标指标
  path: /FactorCylinder
  order: 2
---

# FactorCylinder 圆柱背景图标指标

服务面积等指标展示，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/factorCylinder.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题色 | `red` \| `green` \| `yellow` \| `orange` | - |
| icon | 图标名，对应 `ui-Icon` 图标库（`Icon/assets` 文件名，不含扩展名） | string | - |
| iconSrc | 自定义图片地址，优先级高于 icon | string | - |
| iconDom | 自定义图标节点，优先级最高 | ReactNode | - |
| pedestalSrc | 底座图片地址 | string | - |
| showIcon | 是否展示左侧图标区 | boolean | 传入 icon / iconSrc / iconDom 时为 true |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
