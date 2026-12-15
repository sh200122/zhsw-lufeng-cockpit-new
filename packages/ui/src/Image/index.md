---
order: 3
nav:
  title: 组件
  path: /components
group:
  title: 通用
  path: /general
  order: 1
---

# Image 图片

参照 Ant Design Image 的基础展示能力，用于简单展示图片。

## 基本用法

<code src="../demo/image.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| src | 图片地址 | string | - |
| alt | 替代文本 | string | '' |
| width | 图片宽度 | number \| string | - |
| height | 图片高度 | number \| string | - |
| className | 图片 className | string | - |
| style | 图片样式 | CSSProperties | - |
| wrapperClassName | 外层容器 className | string | - |
| wrapperStyle | 外层容器样式 | CSSProperties | - |
| fallback | 加载失败时的兜底图，支持图片地址或自定义节点 | string \| ReactNode | - |
| placeholder | 加载中占位内容 | ReactNode | - |
| onLoad | 加载完成回调 | function | - |
| onError | 加载失败回调 | function | - |
