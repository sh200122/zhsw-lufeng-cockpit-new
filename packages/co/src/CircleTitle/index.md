---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 圆环标题
  path: /circle-title
  order: 12
---

# CircleTitle 圆环标题

左侧圆环图标 + 标题文案，参照 Figma 节点 `1073:22235` 实现。

## 基本用法

<code src="../demo/circleTitle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题文案 | ReactNode | - |
| text | 标题文案（`title` 别名） | ReactNode | - |
| children | 自定义内容，优先级高于 `title` / `text` | ReactNode | - |
| iconSrc | 自定义圆环图标 | string | `assets/circleIcon.svg` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |
