---
order: 7
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# MoreSquareInfo 多方块数值

多位数字方块 + 单位，参照 Figma 节点 `1141:12517` 实现。

## 基本用法

<code src="../demo/moreSquareInfo.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| digitCount | 数字方块位数 | number | `5` |
| unitStyle | 单位样式 | CSSProperties | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
