---
order: 4
nav:
  title: 组件
  path: /components
group:
  title: 通用
  path: /general
  order: 1
---

# BottomNavButton 底部导航按钮

驾驶舱底部导航按钮，参照 Figma 设计稿实现，支持默认与选中两种状态。

## 基本用法

<code src="../demo/bottomNavButton.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 按钮文案 | ReactNode | - |
| label | 按钮文案，与 children 作用相同 | ReactNode | - |
| active | 是否选中 | boolean | false |
| width | 按钮宽度 | number \| string | 137 |
| height | 按钮高度 | number \| string | 42 |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onClick | 点击回调 | function | - |
