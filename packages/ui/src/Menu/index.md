---
order: 1
nav:
  title: 组件
  path: /components
group:
  title: 导航
  path: /navigation
  order: 2
---

# Menu 导航菜单

顶部平台切换导航菜单，参照 Figma 设计稿实现，支持展示与下拉切换。

## 基本用法

<code src="../demo/menu.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 菜单项 | `{ key, label }[]` | - |
| value | 当前选中项 key | string | - |
| defaultValue | 默认选中项 key | string | - |
| label | 展示文案，无 items 时使用 | ReactNode | - |
| children | 展示文案，与 label 作用相同 | ReactNode | - |
| showArrow | 是否显示下拉箭头 | boolean | true |
| open | 是否展开下拉 | boolean | - |
| defaultOpen | 默认是否展开 | boolean | false |
| width | 触发区宽度 | number \| string | 232 |
| height | 触发区高度 | number \| string | 54 |
| dropdownWidth | 下拉面板宽度 | number \| string | 300 |
| dropdownMaxHeight | 下拉列表最大高度，超出滚动 | number \| string | 320 |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onChange | 选中项变化回调 | `(key, item) => void` | - |
| onOpenChange | 展开状态变化回调 | `(open) => void` | - |
| onClick | 点击触发区回调 | function | - |
