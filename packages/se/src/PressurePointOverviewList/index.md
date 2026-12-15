---
order: 6
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度生产
  path: /water-supply-dispatch-production
  order: 3
---

# PressurePointOverviewList 客服工单

供水调度生产页左侧客服工单列表。外层复用 `co-Container`，工单卡片复用 `co-PressurePointInfoCard`，数据口径与 `WorkOrderTracking` 一致，布局为 `400 x 548` 单列滚动。

| 模块 | 复用组件 |
| --- | --- |
| 外层容器 | `Container` |
| 工单卡片 | `PressurePointInfoCard` |

## 基本用法

<code src="../demo/pressurePointOverviewList.jsx"></code>
