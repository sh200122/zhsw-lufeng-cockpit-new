---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 副标题
  path: /subtitle
  order: 15
---

# Subtitle 副标题

带竖条图标的副标题，参照 Figma 节点 `1073:8776`、`1073:8488` 实现，支持右侧 `extra` 扩展区。

## 基本用法

<code src="../demo/subtitle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题文案 | ReactNode | - |
| text | 标题文案，`title` 别名 | ReactNode | - |
| children | 标题内容，优先级高于 `title` / `text` | ReactNode | - |
| extra | 右侧扩展内容 | ReactNode | - |
| iconSrc | 左侧竖条图标 | string | `assets/icon.png` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
