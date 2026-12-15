---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 管网
  path: /pipe-network
  order: 17
---

# SuggestionInfo 建议信息条

建议/提示信息条，带箭头图标与渐变背景，参照 Figma 节点 `1073:23441`、`1073:23448` 实现。宽度随文案长度自适应，也可撑满容器。

## 基本用法

<code src="../demo/suggestionInfo.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 提示文案 | ReactNode | - |
| children | 自定义内容，优先级高于 `text` | ReactNode | - |
| arrowSrc | 箭头图标 | string | `assets/arrow.png` |
| block | 是否撑满父容器宽度 | boolean | `false` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
