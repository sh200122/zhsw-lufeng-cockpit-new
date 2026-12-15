---
order: 11
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度总览
  path: /water-supply-dispatch-overview
  order: 8
---

# Userbase 用户规模

基于 `co-Container` 和 `co-PieChart` 组合的用户规模卡片，按 Figma 节点 `1413:18096`、`1413:18614`、`1413:18577` 实现。默认请求 `/cloud/zhsw-ysdh/api/marketingUserStatistics/userType`，也支持通过 `data` 和 `total` 传入业务数据。

## 基本用法

<code src="../demo/userbase.jsx"></code>
