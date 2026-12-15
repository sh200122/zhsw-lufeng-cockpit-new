---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 漏损指标
  path: /factor-leakage
  order: 16
---

# FactorLeakage 漏损指标

左侧 `circleBg` 背景 + 图标，右侧指标文字，参照 Figma 设计稿（`1305:34613`、`1305:34628`、`1073:23005`、`1073:23794`）实现。

## 基本用法

<code src="../demo/factorLeakage.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题色 | `blue` \| `cyan` \| `green` \| `gold` | `blue` |
| size | 尺寸 | `large` \| `small` | `large` |
| icon | 图标名，对应 `ui-Icon` 图标库 | string | - |
| iconSrc | 自定义图标地址 | string | - |
| iconDom | 自定义图标节点 | ReactNode | - |
| iconWidth | 图标宽度 | number | 随 size |
| iconHeight | 图标高度 | number | 随 size |
| circleBgSrc | 自定义左侧背景遮罩图地址（配合 theme 着色） | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

## 主题说明

| theme | 适用场景 |
| --- | --- |
| blue | 大号指标，蓝色渐变数值 |
| cyan | 大号指标，青色渐变数值 |
| green | 小号指标，绿色渐变数值 |
| gold | 小号指标，金色渐变数值 |
