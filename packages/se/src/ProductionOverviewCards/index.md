---
order: 4
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度生产
  path: /water-supply-dispatch-production
  order: 3
---

# WaterworksStatistics 生产概览卡组

供水调度生产页中部两组指标卡片。

当前接口口径：
- 标题：`GET /cloud/jcss-reborn/facility/list?code=water_supply_plant` 第一条设施 `name`
- 今日供水量、设计能力：`GET /cloud/zhsw-gsfw/api/waterWorks/waterInfo`
- 出水压力、进水水质、出水水质：`GET /cloud/device/realtime/monitor/data/realtimeFactorValueList`

## 基本用法

<code src="../demo/productionOverviewCards.jsx"></code>
