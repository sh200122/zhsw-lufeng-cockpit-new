---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 9
---

# UserWaterFeature 用水特征

基于当前 Figma 节点 `1520:10749` 独立实现的用水特征卡片。组件在卡片头部组合日期区间筛选、模式切换，内部复用 `co.MarketingContainer`、`ui.AlarmStatusTabs`、`co.MoreBarChart` 组合标题、信息区和趋势柱状图。

接口查询参数使用营销侧记录表 `user_id`，不使用户号 `waterUserCode`。未传 `userId` 时仅展示预览数据，不发起接口请求。

| 模块 | 复用组件 |
| --- | --- |
| 头部日期筛选 | `DateRangePicker` |
| 卡片容器 | `MarketingContainer` |
| 全日/夜间切换 | `AlarmStatusTabs` |
| 趋势图 | `MoreBarChart` |

## 基本用法

<code src="../demo/userWaterFeature.jsx"></code>
