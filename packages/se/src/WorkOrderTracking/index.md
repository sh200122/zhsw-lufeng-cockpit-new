---
order: 8
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 服务提质
  path: /service-quality
  order: 10
---

# WorkOrderTracking 工单追踪

基于 Figma 节点 `1073:21596` 实现的工单追踪业务组件。整体标题复用 `co-CircleTitle`，工单卡片复用 `co-PressurePointInfoCard`，SE 组件只负责业务数据映射与 `820 x 467` 的两列布局。

| 模块 | 复用组件 |
| --- | --- |
| 顶部标题 | `CircleTitle` |
| 工单卡片 | `PressurePointInfoCard` |

## 基本用法

<code src="../demo/workOrderTracking.jsx"></code>
