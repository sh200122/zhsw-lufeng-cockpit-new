---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 点位信息
  path: /point-info
  order: 15
---

# PressurePointInfoCard 压力点信息卡片

顶部图标 + 时间 + 多行文本信息，参照 Figma 节点 `1073:10703` 实现。

## 基本用法

<code src="../demo/pressurePointInfoCard.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| time | 时间标题 | ReactNode | - |
| title | 时间标题（`time` 别名） | ReactNode | - |
| datetime | 时间标题（`time` 别名） | ReactNode | - |
| iconSrc | 头部图标地址 | string | `headerIcon.png` |
| items | 信息行 | `{ key?, label, value }[]` | 见 demo |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |
