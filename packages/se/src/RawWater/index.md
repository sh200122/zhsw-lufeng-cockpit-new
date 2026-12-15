---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水业态
  path: /water-supply
  order: 1
---

# RawWater 原水

原水区块，包含总库容与原水管网指标。组件挂载后请求接口获取数据，无数据或接口异常时展示 `-`。

| 指标 | 接口 |
| --- | --- |
| 总库容 | `GET /cloud/zhsw-jcss/api/waterSource/page?page=0&size=10`，对 `rows[].totalStorageCapacity` 求和 |
| 原水管网 | `GET /cloud/zhsw-jcss/api/rawWaterLine/getLineAnalyze?types=5`，取 `data.lineLength` |

## 基本用法

<code src="../demo/rawWater.jsx"></code>
