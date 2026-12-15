---
order: 13
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 9
---

# UserPerformanceBehavior 履约行为

基于当前 Figma 节点 `1536:21353` 独立实现的履约行为卡片。组件在卡片头部组合月份区间筛选，内部复用 `co.MarketingContainer`、`co.BarChart` 和 `ui.DateRangePicker`，默认展示最近 12 个月（含本月）水费柱状图，并高亮欠费月份；摘要包含用户状态、欠费金额、欠费期数、账户余额、最近更新时间。

接口查询参数使用营销侧记录表 `user_id`，不使用户号 `waterUserCode`。未传 `userId` 时仅展示预览数据，不发起接口请求。

| 模块 | 复用组件 |
| --- | --- |
| 头部日期筛选 | `DateRangePicker` |
| 卡片容器 | `MarketingContainer` |
| 趋势图 | `BarChart` |

## 基本用法

<code src="../demo/userPerformanceBehavior.jsx"></code>
