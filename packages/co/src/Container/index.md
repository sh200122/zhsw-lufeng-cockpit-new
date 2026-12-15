---
order: 9
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 区块容器
  path: /container
  order: 9
---

# Container 区块容器

带标题栏的内容区块，标题左侧为 `ui-Icon`，右侧支持 `extra` 扩展区，参照 Figma 设计稿实现。

## 基本用法

<code src="../demo/container.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 区块标题 | ReactNode | - |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | `containerIcon` |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| extra | 标题右侧扩展区 | ReactNode | - |
| headerBgSrc | 标题背景图地址 | string | - |
| headerWaveMaskSrc | 标题右侧波纹遮罩地址 | string | - |
| titleWaveMaskSrc | 标题下方波纹装饰地址 | string | - |
| className | 容器 className | string | - |
| headerClassName | 标题栏 className | string | - |
| bodyClassName | 内容区 className | string | - |
| style | 容器样式 | CSSProperties | - |

`children` 为区块内容区。
