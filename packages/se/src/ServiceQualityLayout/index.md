---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 服务提质
  path: /service-quality
  order: 10
---

# ServiceQualityLayout 服务提质页

基于 Figma 节点 `1073:21248` 实现的服务提质整页布局，将 `CustomerOrderOverview`、`WorkOrderTracking`、`WorkOrderAnalysis` 三列组合在 `1920 x 720` 画布中。中间面板框对齐 Figma 节点 `1073:21255`（`1800 x 544`，半透明白边 + 四角 `#1effdd` 装饰）；可通过 `panelBackgroundSrc` 传入切图背景。

| 区域 | 组件 | Figma 参考 |
| --- | --- | --- |
| 左列 | `CustomerOrderOverview` | `1073:21346` 起，宽约 `400` |
| 中列 | `WorkOrderTracking` | `1073:21596`，`820 x 467` |
| 右列 | `WorkOrderAnalysis` | `1073:21591` 起，宽约 `400` |

## 基本用法

<code src="../demo/serviceQualityLayout.jsx"></code>
