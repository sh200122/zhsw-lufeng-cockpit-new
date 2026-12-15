---
order: 11
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 供水调度-输配
  path: /water-supply-distribution
  order: 9
---

# WaterVolumeTrend 水量趋势

参考 `OutletPressureTrend` 骨架实现的水量趋势组件。

当前复用组件：
- `@vtx/co` `GeneralModel`
- `@vtx/co` `ThresholdRangeLineChart`
- `@vtx/co` `MyEmpty`
- `@vtx/ui` `Tabs`
- `@vtx/ui` `Select`
- `@vtx/ui` `DateRangePicker`
- `@vtx/ui` `Text`

固定监测量：
- 出水量 `w_wv_out_total`
- 进水量 `w_wv_in_total`

## 基本用法

<code src="./demo.jsx"></code>
