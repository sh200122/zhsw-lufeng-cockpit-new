---
order: 6
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# FactorLevel 等级指标

左侧圆形徽章 + `ui-Icon` 图标，右侧标题 + 星级，支持蓝 / 青 / 绿三种主题，参照 Figma 节点 `1073:19489` 实现。

## 基本用法

<code src="../demo/factorLevel.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| level | 星级（0 ~ maxLevel） | number | `0` |
| maxLevel | 最大星级 | number | `3` |
| theme | 主题 | `blue` \| `cyan` \| `green` | `blue` |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | 随主题：`ystz` / `ksxw` / `lyxw` |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| iconWidth | 图标宽度 | number | 随主题 |
| iconHeight | 图标高度 | number | 随主题 |
| badgeSrc | 徽章背景图地址 | string | - |
| starSrc | 星级图标地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
