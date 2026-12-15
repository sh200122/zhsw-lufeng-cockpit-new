---
order: 15
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 44
---

# LeakageReasonInvestigationModal 漏损原因排查弹窗

基于 Figma 节点 `1073:22751` 实现的漏损原因排查弹窗。通过 Portal 挂载到 `.cockpit-screen-canvas`（不存在时回退到 `document.body`），外层复用 `co-MarketingModel`，弹窗尺寸与用户画像弹窗一致（`1432 x 680`），内容区超出后纵向滚动，不展示 Tab 切换。

| 区域 | 组件 |
| --- | --- |
| 夜间漏损 | `NighttimeLeakage` |
| 爆管原因 | `ExplosionReason` |
| 管网健康 | `PartitionHealthReasons` |
| 问题诊断 | `ProblemDiagnosis` |
| 建议措施 | `RecommendedMeasures` |

## 基本用法

<code src="./demo.jsx"></code>

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否显示弹窗 | `boolean` | `false` |
| onClose | 点击遮罩或关闭按钮回调 | `() => void` | - |
| className | 自定义 overlay 类名 | `string` | `''` |
| partitionId | 分区 ID，用于管网健康与分区信息查询；页面传入，未传时不兜底 | `string` | `''` |
| partitionInfo | 分区详情，传入后不再请求分区信息 | `object` | - |
| partitionAreaId | 夜间漏损分区 ID，默认取 `partitionInfo.id` 或 `partitionId` | `string` | - |
| timeType | 时间粒度，传给爆管原因与夜间漏损 | `'year' \| 'month' \| 'day'` | `'month'` |
| timeValue | 时间锚点，格式 `YYYY-MM-DD` | `string` | 当前月 |
| month | 管网健康月份，格式 `YYYY-MM` | `string` | 由 `timeValue` 推导 |
| startDate | 夜间漏损自定义开始日期 | `string` | - |
| endDate | 夜间漏损自定义结束日期 | `string` | - |
| explosionReasonModel | 爆管原因静态数据，传入后不再请求接口 | `object` | - |
| nighttimeLeakageModel | 夜间漏损静态数据，传入后不再请求接口 | `object` | - |
| partitionHealthReasonsModel | 管网健康静态覆盖数据 | `object` | - |

## 接口说明

除 `ProblemDiagnosis`、`RecommendedMeasures` 外，其余模块在弹窗打开后会按 `partitionId` 与时间参数自动请求接口；若未传分区 `id`，则不会兜底 `11`，夜间漏损与分区信息接口也不会发起请求。顶部“分区”下拉改为真实分区列表，不再使用层级 `levelSelect`。

| 模块 | 接口 |
| --- | --- |
| 分区下拉 | `GET /cloud/ecgs/api/dma/partition/setting/list` |
| 爆管原因 | `POST /cloud/zhsw-znfx/api/pipiBurstAlarm/listByBody` |
| 夜间漏损 | `POST /cloud/ecgs/api/night/min/flow/analysis/summary`、`/trend` |
| 管网健康 | 看板聚合接口（`fetchPartitionHealthReasonsKanbanData`） |
