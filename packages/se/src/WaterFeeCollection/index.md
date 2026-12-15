---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 5
---

# WaterFeeCollection 水费回收

精准营销右侧水费回收看板。当前组件支持 `ui.DateRangePicker` 月份区间筛选，且会联动下方 `水费趋势` 与 `缴费渠道` 两个视图。

| 模块 | 复用组件 |
| --- | --- |
| 标题容器 | `Container` |
| 回收率仪表 | `FanChart` |
| 趋势切换 | `AlarmStatusTabs` |
| 柱线图 | `ThreeDBarChart` |
| 渠道占比 | `PieChart` |
| 建议文案卡 | `InfoCard` |

## 基本用法

<code src="../demo/waterFeeCollection.jsx"></code>
