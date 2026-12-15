---
order: 4
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水业态
  path: /water-supply
  order: 1
---

# UseWater 用水

用水区块，包含用水户与居民小区指标。组件挂载后请求接口获取数据，无数据或接口异常时展示 `-`。

| 指标 | 接口 |
| --- | --- |
| 用水户 | `POST /cloud/sjzt-reborn/api/v101/indicator/indicatorRecord/queryIndicatorFormBySummary`，`formKey: indicator_form_ys`，取 `data[].indicator_basic_ysh` 求和，单位 `户` |
| 居民小区 | 同上，取 `data[].indicator_basic_jmxq` 求和（与用水户同一次请求） |

## 基本用法

<code src="../demo/useWater.jsx"></code>
