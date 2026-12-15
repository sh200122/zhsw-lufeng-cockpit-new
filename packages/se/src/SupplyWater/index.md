---
order: 3
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水业态
  path: /water-supply
  order: 1
---

# SupplyWater 供水

供水区块，包含供水厂、管网、供水能力、日均供水与供水泵站。组件挂载后请求接口获取数据，无数据或接口异常时展示 `-`。

| 指标 | 接口 |
| --- | --- |
| 供水厂 | `GET /cloud/zhsw-jcss/api/waterSupplyPlant/page`，取 `data.total` |
| 供水泵站 | `GET /cloud/zhsw-jcss/api/pumpStation/page`，取 `data.total` |
| 供水管网 | `GET /cloud/zhsw-jcss/api/waterSupply/line/getLineAnalyze?type=4`，取 `data.count` |
| 管网长度 | 同上，取 `data.lineLength` |
| 供水能力 | `GET /cloud/zhsw-gsfw/api/waterWorks/waterInfo`，取 `data.totalWaterSupplyDeal` |
| 近30天日均供水 | `POST .../queryIndicatorFormBySummary`，`formKey: indicator_form_gs`，取 `data[].indicator_basic_jsstrjgs` 求和 |

## 基本用法

<code src="../demo/supplyWater.jsx"></code>
