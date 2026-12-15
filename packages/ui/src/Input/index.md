---
order: 1
nav:
  title: 组件
  path: /components
group:
  title: 表单
  path: /form
  order: 4
---

# Input 输入框

驾驶舱表单输入框，参照 Figma 设计稿（`198:21794`）实现，支持标签与占位符。

## 基本用法

<code src="../demo/input.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 标签文案 | ReactNode | - |
| placeholder | 占位符 | string | - |
| value | 输入值 | string | - |
| defaultValue | 默认输入值 | string | - |
| width | 输入框宽度 | number \| string | 312 |
| className | 外层 className | string | - |
| style | 外层样式 | CSSProperties | - |
| inputClassName | input 元素 className | string | - |
| onChange | 输入变化回调 | function | - |
