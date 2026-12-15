---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用模块
  path: /general-model
  order: 16
---

# GeneralModel 通用模块

大屏通用模块外层容器，含标题栏装饰与渐变背景，参照 Figma 节点 `198:21747`（外层 `198:21688`，标题栏 `198:21746`）实现。

## 基本用法

<code src="../demo/generalModel.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 模块标题 | ReactNode | - |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | `containerIcon` |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| extra | 标题右侧扩展区 | ReactNode | - |
| closable | 是否显示关闭按钮 | boolean | `false` |
| onClose | 关闭回调，传入时也会显示关闭按钮 | () => void | - |
| showHeader | 是否显示标题栏，默认有 `title` 时显示 | boolean | - |
| topBgSrc | 顶部渐变线地址 | string | - |
| titleBgSrc | 标题背景图地址 | string | - |
| leftWave1Src | 标题下渐变波纹地址 | string | - |
| leftWave2Src | 左侧装饰波纹地址 | string | - |
| bottomBgSrc | 标题下分割线地址 | string | - |
| closeIconSrc | 关闭图标地址 | string | - |
| className | 容器 className | string | - |
| headerClassName | 标题栏 className | string | - |
| bodyClassName | 内容区 className | string | - |
| style | 容器样式 | CSSProperties | - |

`children` 为模块内容区。
