---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度总览
  path: /water-supply-dispatch-overview
  order: 2
---

# AlarmRecord 报警记录

供水调度总览右侧报警记录区块，包含标题、状态切换和告警记录滚动列表。组件挂载后请求分页接口获取报警数据，并按状态切换重新加载。

| 模块 | 接口 / 组件 |
| --- | --- |
| 状态切换 | `AlarmStatusTabs` |
| 报警记录列表 | `AlarmRecordItem` |
| 报警分页数据 | `GET /cloud/device/alarmInfo/page` |

## 基本用法

<code src="../demo/alarmRecordPanel.jsx"></code>
