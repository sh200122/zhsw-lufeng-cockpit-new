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

# TroubleInfo 问题信息

主要/次要问题信息卡片，参照 Figma 节点 `1073:23602` 实现，支持 `primary`、`secondary` 两种主题，宽度随容器自适应。

## 基本用法

<code src="../demo/troubleInfo.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 主题 | `primary` \| `secondary` | `primary` |
| title | 标题 | ReactNode | 按主题取默认值 |
| text | 问题描述 | ReactNode | - |
| children | 自定义内容，优先级高于 `text`，可用于高亮片段 | ReactNode | - |
| circleBgSrc | 底座图标 | string | `assets/circleBg.png` |
| arrowSrc | 箭头图标 | string | `assets/arrow.png` |
| leftBgSrc | 主要问题背景 | string | `assets/leftBg.png` |
| rightBgSrc | 次要问题背景 | string | `assets/rightBg.png` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### 主题说明

| theme | 默认标题 | 说明 |
| --- | --- | --- |
| `primary` | 主要问题 | 使用 `leftBg.png`，右侧斜切 |
| `secondary` | 次要问题 | 使用 `rightBg.png`，左侧斜切 |

### 主题别名

`theme` 也支持 `main` / `minor` / `主要问题` / `次要问题` 等别名。

### 高亮文案

通过 `children` 传入自定义内容，并对关键数值使用 `co-trouble-info-highlight` 类名。
