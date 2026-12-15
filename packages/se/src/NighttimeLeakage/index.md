---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 40
---

# NighttimeLeakage 夜间漏损

基于 Figma 节点 `2308:23692` 实现的 `se` 业务组件。外层复用 `co-MarketingContainer`，左侧复用 `co-FactorLeakage` 与 `co-TongHuanInfo`，右侧复用 `co-LeakageBarLineChart` 作为底图，再用 `ui-Image` 本地叠加第二条线和右轴信息。

## 基本用法

<code src="../demo/nighttimeLeakage.jsx"></code>

## 复用说明

| 区域 | 组件 |
| --- | --- |
| 外层卡片 | `MarketingContainer` |
| 指标块 | `FactorLeakage` |
| 同环比 | `TongHuanInfo` |
| 图表底层网格/X 轴/左 Y 轴 | `LeakageBarLineChart` |
| SVG 背景与折线覆盖层 | `Image` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 业务模型 | object | 内置 Figma 默认模型 |
| partitionInfo | DMA 分区信息，取 `partitionInfo.id` 作为 `partitionAreaId` | object | - |
| partitionAreaId | 直接指定分区 ID，优先级高于 `partitionInfo.id` | string \| number | - |
| timeType | 时间粒度，兼容 `year / month / day` | string | `month` |
| timeValue | 查询基准时间 | string \| Date | - |
| startDate | 直传开始日期，传入后优先于 `timeType + timeValue` | string | - |
| endDate | 直传结束日期，传入后优先于 `timeType + timeValue` | string | - |
| queryParams | 额外接口参数，会和上面业务参数合并 | object | `{}` |
| requestDisabled | 禁用自动请求 | boolean | `false` |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

完整默认模型与归一化逻辑见 `logic.js`。

## 接口适配表

| 组件字段 | kanban 原接口 | 请求参数映射 | 返回字段映射 |
| --- | --- | --- | --- |
| 左侧 3 个指标卡 | `POST /cloud/ecgs/api/night/min/flow/analysis/summary` | `partitionAreaId <- partitionAreaId/partitionInfo.id`；`startDate/endDate <- startDate/endDate 或 timeType+timeValue`；`collectFrequency <- timeType`；固定 `needTb/needHb=true` | `avgMinNightValue -> 夜间最小流量`；`nightCumulativeFlowValue -> 夜间累计用水量`；`nightReasonableFlowValue -> 夜间合理用水量`；`*Tb/*Hb -> 同比/环比` |
| 右侧趋势图 | `POST /cloud/ecgs/api/night/min/flow/analysis/trend` | 同上，但 `collectFrequency` 按 kanban 规则转换为 `year -> month`，其余 -> `day` | `time -> xAxisLabels`；`minNightValue -> 当期折线`；`tbMinNightValue -> 去年同期折线` |

## 接口说明

- 不传 `model` 且能解析出完整查询参数时，组件会自动请求 `summary + trend` 两个接口。
- 自动请求失败时，指标会降级为占位值，静态预览图层不会再误显示假数据。
- 仅做文档/静态预览时，继续传 `model` 或 `requestDisabled`。
