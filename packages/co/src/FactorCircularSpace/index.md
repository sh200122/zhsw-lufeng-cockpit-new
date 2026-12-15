---
order: 4
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# FactorCircularSpace 圆环空间指标

左侧圆环空间装饰（APNG 动画）+ 右侧指标文字 + 帮助提示，支持绿 / 橙两种主题，参照 Figma 节点 `1141:9179`、`1141:9038` 实现。

> 说明：Figma 中 green 装饰层 `右侧1 1` 导出为 77 帧 APNG；orange 装饰层 `色相/饱和度 582` 仅为静态 PNG。orange 主题已基于 green 动画资源做色相偏移（约 -140°，对齐 `#f6b428` 橙金色）生成对应 APNG，以保证两主题动画一致。

## 基本用法

<code src="../demo/factorCircularSpace.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题 | `green` \| `orange` | `green` |
| tip | 帮助提示文案，传入后悬停问号图标显示 | ReactNode | - |
| showTip | 是否显示帮助提示图标 | boolean | `true` |
| tipDom | 自定义帮助提示节点 | ReactNode | - |
| helpTipSrc | 帮助提示图标地址 | string | - |
| circularSpaceSrc | 圆环空间装饰图地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
