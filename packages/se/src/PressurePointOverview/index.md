---
order: 6
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度压力点
  path: /water-supply-dispatch-pressure-point
  order: 5
---

# OverviewStressPoints 压力点总览

基于 Figma 压力点总览区域实现。

当前复用组件：
- `@vtx/co` `Container`
- `@vtx/co` `FactorRing`
- `@vtx/ui` `Text`
- `@vtx/ui` `Image`

当前接口：
- `POST /cloud/zhsw-jcyj/api/waterPressure/statistic`

字段映射：
- 压力达标数量：`pressureStandardNum`
- 压力波动数量：`pressureChangeNum`
- 设备离线数量：`offlineNum`
- 压力报警数量：`pressureAlarmNum`
- 总数：`totalFacilityNum`

## 基本用法

<code src="./demo.jsx"></code>
