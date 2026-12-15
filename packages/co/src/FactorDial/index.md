---
order: 5
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# FactorDial 表盘指标

左侧半圆表盘 + 中心双位数字 + 右侧指标文字 + 帮助提示，参照 Figma 节点 `1141:9049` 实现。

## 基本用法

<code src="../demo/factorDial.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称，支持 ReactNode 混排 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| dialValue | 表盘中心双位数字，未传 `percent` 时同步驱动指针与进度弧 | number \| string | `0` |
| percent | 表盘进度（0-100），控制指针与进度弧；不传时取 `dialValue` | number | - |
| tip | 帮助提示文案 | ReactNode | - |
| showTip | 是否显示帮助提示图标 | boolean | `true` |
| tipDom | 自定义帮助提示节点 | ReactNode | - |
| helpTipSrc | 帮助提示图标地址 | string | - |
| gridScaleSrc | 表盘刻度栅格图地址 | string | - |
| arcTrackSrc | 表盘轨道图地址 | string | - |
| arcProgressSrc | 表盘进度弧图地址 | string | - |
| pointerSrc | 表盘指针图地址 | string | - |
| labelStyle | 标题样式 | CSSProperties | - |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
