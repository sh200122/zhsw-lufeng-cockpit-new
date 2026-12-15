---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用模块
  path: /general-model
  order: 16
---

# MarketingModel 营销弹窗

大屏营销弹窗外层容器，含背景边框、标题栏与关闭按钮，参照 Figma 节点 `1073:19190` 实现（仅外层壳，不含内部业务内容）。

## 基本用法

<code src="../demo/marketingModel.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 弹窗标题 | ReactNode | - |
| extra | 标题右侧扩展区（关闭按钮左侧） | ReactNode | - |
| closable | 是否显示关闭按钮 | boolean | `false` |
| onClose | 关闭回调，传入时也会显示关闭按钮 | () => void | - |
| showHeader | 是否显示标题栏，默认有 `title` 时显示 | boolean | - |
| panelBgSrc | 自定义弹窗背景图；不传时使用 CSS 边框样式 | string \| false | - |
| closeIconSrc | 关闭图标地址 | string | - |
| className | 容器 className | string | - |
| headerClassName | 标题栏 className | string | - |
| bodyClassName | 内容区 className | string | - |
| style | 容器样式 | CSSProperties | - |

`children` 为弹窗内容区。
