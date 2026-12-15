---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 顶部标题
  path: /top-title
  order: 14
---

# TopTitle 顶部标题

面板顶部标题条，左右装饰箭头 + 渐变标题 + 底座扫光背景，参照 Figma 节点 `198:21623` 实现。

## 基本用法

<code src="../demo/topTitle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题文案 | ReactNode | - |
| text | 标题文案（`title` 别名） | ReactNode | - |
| bgSrc | 自定义底座背景图地址 | string | `bg.png` |
| iconSrc | 自定义左右装饰图地址 | string | `icon.png` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |
