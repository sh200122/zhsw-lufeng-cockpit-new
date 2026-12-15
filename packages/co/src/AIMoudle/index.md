---
order: 6
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: AI 模块
  path: /ai-moudle
  order: 6
---

# AIMoudle AI 模块

AI 助手入口模块，含光晕、轨道装饰与标题文字，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/aiMoudle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 模块标题 | ReactNode | `生产助手` |
| avatarSrc | 头像/球体图片地址 | string | - |
| glowSrc | 光晕图片地址 | string | - |
| lineSrc | 装饰线图片地址 | string | - |
| shadowWideSrc | 宽阴影图片地址 | string | - |
| shadowNarrowSrc | 窄阴影图片地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onClick | 点击回调 | (event) => void | - |
