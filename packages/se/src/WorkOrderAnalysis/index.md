---
order: 7
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 服务提质
  path: /service-quality
  order: 10
---

# WorkOrderAnalysis 工单分析

基于当前 Figma 真源节点 `2529:8212` 实现的工单分析业务组件。整体标题复用 `co-CircleTitle`，内部两段标题栏复用 `co-Container`，上半区工单来源图继续复用 `co-PieChart`，并按“用户规模”风格收敛共享 legend 与中心文案，下半区高发工单排行复用 `co-GDProgress`，时间筛选复用 `ui-DatePicker`，仅支持 `year / month` 粒度切换。

| 模块 | 复用组件 |
| --- | --- |
| 顶部标题 | `CircleTitle` |
| 区块标题栏 | `Container` |
| 工单来源图例环图 | `PieChart` |
| 高发工单排行 | `GDProgress` |
| 时间筛选 | `DatePicker` |

## 基本用法

<code src="../demo/workOrderAnalysis.jsx"></code>
