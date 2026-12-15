---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 9
---

# WaterTotalInfo 水量异常统计

基于 Figma 节点 `1413:18343` 中部三个统计实现：上月水量骤增、上月水量骤减、本月 0 吨用水。组件只组合 `ui-Image`、`co-FactorCircularSpace`、`co-FactorDial`，默认按当前自然月请求水量分析统计接口，业务数据也可通过 `items` 覆盖。

## 基本用法

<code src="../demo/waterTotalInfo.jsx"></code>
