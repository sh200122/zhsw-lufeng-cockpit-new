---
order: 5
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度生产
  path: /water-supply-dispatch-production
  order: 4
---

# OverviewConfigurationData 数据概览

基于 Figma 节点 `214:24856` 实现的数据概览面板。

复用组件：
- `@vtx/co` `ConfigurationFactor`
- `@vtx/ui` `Text`

当前数据来源：
- `GET /cloud/jcss-reborn/facility/list?code=water_supply_plant`，取第一条设施 `id`
- `GET /cloud/device/realtime/monitor/data/realtimeFactorValueList?collectFrequency=realtime&objectId=<facilityId>`

当前展示指标：
- 出水压力
- 流量-瞬时
- 流量-累计
- 进水氨氮
- 出水 pH
- 出水浊度
- 出水余氯

## 基本用法

<code src="./demo.jsx"></code>
