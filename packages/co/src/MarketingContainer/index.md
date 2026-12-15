---
order: 3
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用模块
  path: /general-model
  order: 16
---

# MarketingContainer 营销卡片容器

营销模块卡片外层容器，含标题栏与内容区，参照 Figma 节点 `1073:19546`、`1073:19479` 实现；特殊标题样式参照 `1073:23629`。

## 基本用法

<code src="../demo/marketingContainer.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 卡片标题 | ReactNode | - |
| subTitle | 特殊标题副文案，传入后默认启用特殊标题样式 | ReactNode | - |
| titleType | 标题样式，`default` 单行标题；`special` 渐变主标题 + 副标题 | `'default' \| 'special'` | `'default'` |
| extra | 标题右侧扩展区 | ReactNode | - |
| width | 卡片宽度 | number \| string | `692` |
| height | 卡片高度 | number \| string | `274` |
| showHeader | 是否显示标题栏，默认有 `title` 或 `extra` 时显示 | boolean | - |
| className | 容器 className | string | - |
| headerClassName | 标题栏 className | string | - |
| titleClassName | 标题 className | string | - |
| subTitleClassName | 副标题 className | string | - |
| bodyClassName | 内容区 className | string | - |
| style | 容器样式，可覆盖宽高 | CSSProperties | - |

`children` 为卡片内容区。
