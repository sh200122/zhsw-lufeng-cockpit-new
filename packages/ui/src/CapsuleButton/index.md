---
order: 8
nav:
  title: 组件
  path: /components
group:
  title: 通用
  path: /general
  order: 1
---

# CapsuleButton 胶囊按钮

驾驶舱顶部平台切换胶囊按钮，参照 Figma 设计稿（`214:24846`）实现。

## 基本用法

<code src="../demo/capsuleButton.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 按钮文案 | ReactNode | - |
| label | 按钮文案，与 children 作用相同 | ReactNode | - |
| width | 按钮宽度，不传则随文案自适应 | number \| string | - |
| height | 按钮高度 | number \| string | 36 |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onClick | 点击回调 | function | - |
