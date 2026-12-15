---
order: 3
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# FactorRing 圆环指标

数值 + 标签 + 圆环装饰 + `ui-Icon` 图标，支持蓝 / 橙 / 红 / 灰四种主题，参照 Figma 节点 `198:21871`、`198:21873`、`198:21875`、`198:21885` 实现。

## 基本用法

<code src="../demo/factorRing.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题 | `blue` \| `orange` \| `red` \| `gray` | `blue` |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | 随主题：`ylbd` / `yldb` / `ylbj` / `sblx` |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| iconWidth | 图标宽度 | number | `20` |
| iconHeight | 图标高度 | number | `20` |
| ringFrameSrc | 圆环装饰图地址 | string | - |
| ringPosition | 圆环位置 | `left` \| `right` | 随主题：蓝/灰 `right`，橙/红 `left` |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
