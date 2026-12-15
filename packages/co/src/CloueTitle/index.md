---
order: 11
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 云标题
  path: /cloue-title
  order: 11
---

# CloueTitle 云标题

云平台标签，背景为 `cloud.png`（160×42），文字居中渐变，参照 Figma 节点 `198:16540` 实现。

## 基本用法

<code src="../demo/cloueTitle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题文案 | ReactNode | - |
| text | 标题文案（`title` 别名） | ReactNode | - |
| bgSrc | 自定义背景图地址 | string | `cloud.png` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |
