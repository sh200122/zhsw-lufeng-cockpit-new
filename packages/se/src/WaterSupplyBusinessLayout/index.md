---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水业态
  path: /water-supply
  order: 1
---

# WaterSupplyBusinessLayout 供水业态布局

左侧供水业态信息面板，展示服务面积与服务人口。组件挂载后请求接口获取数据，无数据或接口异常时展示 `-`。

| 指标 | 接口 |
| --- | --- |
| 服务面积 | `POST /cloud/sjzt-reborn/api/v101/indicator/indicatorRecord/queryIndicatorFormBySummary`，`formKey: indicator_form_gsytbj`，取 `data[].indicator_basic_fwmj` 求和 |
| 服务人口 | 同上，取 `data[].indicator_basic_fwrk` 求和 |

## 基本用法

<code src="../demo/waterSupplyBusinessLayout.jsx"></code>
