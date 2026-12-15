---
order: 2
nav:
  title: 组件
  path: /components
group:
  title: 通用
  path: /general
  order: 1
---

# Icon 图标

将图片放入 `Icon/assets` 目录后，通过 `icon` 属性即可使用（文件名为图标名，不含扩展名）。

## 基本用法

<code src="../demo/icon.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| icon | 图标名，对应 assets 目录下文件名（不含扩展名） | string | - |
| src | 自定义图片地址，优先级高于 icon | string | - |
| width | 图片宽度 | number \| string | - |
| height | 图片高度 | number \| string | - |
| spin | 是否旋转 | boolean | false |
| rotate | 旋转角度 | number | - |
| onClick | 点击回调 | function | - |
