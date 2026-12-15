---
order: 2
nav:
  title: 组件
  path: /components
group:
  title: 表单
  path: /form
  order: 4
---

# Select 选择器

驾驶舱表单下拉选择器，参照 Figma 设计稿（`268:31648`）实现，支持标签、占位符与右侧下拉箭头。

## 基本用法

<code src="../demo/select.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 标签文案 | ReactNode | - |
| placeholder | 未选中时的占位文案 | string | 请选择 |
| items | 选项列表 | `{ key, label }[]` | `[]` |
| value | 当前选中项 key | string | - |
| defaultValue | 默认选中项 key | string | - |
| open | 是否展开下拉 | boolean | - |
| defaultOpen | 默认是否展开 | boolean | false |
| width | 选择框宽度 | number \| string | 312 |
| dropdownMaxHeight | 下拉列表最大高度 | number \| string | 200 |
| className | 外层 className | string | - |
| style | 外层样式 | CSSProperties | - |
| onChange | 选中项变化回调 | `(key, item) => void` | - |
| onOpenChange | 展开状态变化回调 | `(open) => void` | - |
