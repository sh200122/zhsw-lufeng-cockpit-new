---
order: 6
nav:
  title: 组件
  path: /components
group:
  title: 通用
  path: /general
  order: 1
---

# Button 操作按钮

驾驶舱列表内的小型操作按钮，参照 Figma 设计稿（`198:17811`）实现，常用于「派单」「解除」等行内操作。

## 基本用法

<code src="../demo/button.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 按钮文案 | ReactNode | - |
| label | 按钮文案，与 children 作用相同 | ReactNode | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onClick | 点击回调 | function | - |
