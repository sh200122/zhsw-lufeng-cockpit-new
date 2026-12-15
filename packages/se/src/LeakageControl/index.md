---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 40
---

# LeakageControl 漏损控制成效

基于 Figma 节点 `2529:8171` 实现的 `se` 业务组件。外层复用 `co-Container`，主指标区使用 `ui-Image + ui-Text` 组合，同环比区复用 `co-TongHuanInfo`。

## 基本用法

<code src="../demo/leakageControl.jsx"></code>

## 复用映射

| Figma 节点 / 层 | UI 责任 | 代码归属 | 复用组件 / 实现 | 说明 |
| --- | --- | --- | --- | --- |
| `1073:6080` | 漏损控制成效标题 | `co` | `Container` | 标题与图标由共享容器承载 |
| `1073:6379` | 主指标圆盘 | `se` | `Image + Text` | 以 SVG 数据 URI 还原视觉底图 |
| `1073:6389` / `1073:6405` | 环比 / 同比 | `co` | `TongHuanInfo` | 背景分别使用 `assets/hbBg.png`、`assets/tbBg.png` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 展示模型 | object | 内置 Figma 默认模型 |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

完整默认模型与归一化逻辑见 `logic.js`。
