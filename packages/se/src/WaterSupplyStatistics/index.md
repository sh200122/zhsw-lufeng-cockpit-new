---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度总览
  path: /water-supply-dispatch-overview
  order: 2
---

# WaterSupplyStatistics 供水统计

供水调度总览左侧供水统计区块，包含累计供水量、设计能力与近 30 天供水量趋势。组件挂载后请求接口获取数据，无数据或接口异常时展示 `-`。

| 指标 | 接口 |
| --- | --- |
| 累计供水量 | `GET /cloud/zhsw-gsfw/api/waterWorks/waterInfo`，取 `data.totalWaterSupply` |
| 设计能力 | `GET /cloud/zhsw-gsfw/api/waterWorks/waterInfo`，取 `data.totalWaterSupplyDeal`；按当日/当月时间区间传参请求对应值 |
| 近 30 天供水量趋势 | `GET /cloud/device/realtime/monitor/data/eCharts`，参数 `monitorItemCode=w_wv_out_total`、`facilitySubTypes=water_supply_plant`，按日期聚合所有供水厂趋势 |

## 基本用法

<code src="../demo/waterSupplyStatistics.jsx"></code>
