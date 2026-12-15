---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: AI 爆管助手
  path: /ai-moudle-panel
  order: 8
---

# AIMoudle 爆管数字助手

爆管 AI 助手侧栏面板，包含列表、详情、关阀分析三个视图，参照 Figma 节点 `1073:5691`、`1073:9356`、`1073:9978` 实现。

| 视图 | 组件 | Figma 节点 |
| --- | --- | --- |
| 列表 | `AIMoudleList` | `1073:5691`（机器人 `1073:5769`） |
| 详情 | `AIMoudleDetail` | `1073:9356` |
| 关阀分析 | `AIMoudleAnalyze` | `1073:9978` |

复用组件：

- `@vtx/co` `MoreLineChart`
- `@vtx/co` `MyEmpty`

## 交互演示

挂载后会调用爆管报警列表接口加载数据；无数据则展示空状态。

<code src="../demo/aiMoudle.jsx"></code>

## AIMoudlePanel

推荐使用容器组件串联列表、详情、关阀分析三屏数据流。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| listParams | 爆管报警列表查询参数 | `object` | - |
| onClose | 关闭列表 | `() => void` | - |
| onValveClick | 阀门选中回调 | `(valve) => void` | - |

数据接口：

| 接口 | 说明 |
| --- | --- |
| `GET /cloud/zhsw-znfx/api/pipiBurstAlarm/list` | 爆管报警列表 |
| `GET /cloud/zhsw-znfx/api/pipiBurstAlarm/getById` | 爆管报警详情 |
| `GET /cloud/device/realtime/monitor/data/eCharts` | 详情趋势图（近 48h 实时监测） |
| `POST /cloud/zhsw-znfx/api/gisAnalyze/explosionRangeAnalysis` | 压降中心列表（关阀分析前置） |
| `POST /cloud/zhsw-znfx/api/gisAnalyze/detonationPointAnalysis` | 关阀 / 扩大关阀 |

## AIMoudleList

列表视图仅包含标题与预测卡片列表（不含统计摘要、时间筛选、输入框）。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | string | `Hi, 我是你的爆管数字Ai助手` |
| items | 预测列表数据 | `PredictionItem[]` | 内置示例 |
| activeId | 当前高亮项 id | string | - |
| onClose | 关闭回调 | `() => void` | - |
| onItemClick | 卡片点击 | `(item) => void` | - |

## AIMoudleDetail

详情视图包含预测卡片、报警指标、趋势图、AI 小结与底部操作按钮。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| card | 顶部预测卡片 | `object` | 内置示例 |
| infoRows | 指标行配置 | `array` | 内置示例 |
| chartData | 折线图数据 | `array` | 内置示例 |
| chartLegend | 图例 | `string[]` | 瞬时流量等 |
| summaryParts | 小结富文本片段 | `array` | 内置示例 |
| onBack | 返回列表 | `() => void` | - |
| onAnalyze | 关阀分析（需先在压降中心选中压力点） | `() => void` | - |
| pressureDropRows | 压降中心列表 | `array` | `[]` |
| pressureDropLoading | 压降中心加载中 | `boolean` | `false` |
| selectedPressurePointCode | 当前选中的压力点编码 | `string` | - |
| onPressurePointSelect | 压降中心选中回调 | `(row) => void` | - |

## AIMoudleAnalyze

关阀分析视图展示需关闭阀门列表及底部操作。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | string | `爆管分析` |
| sectionTitle | 分区标题 | string | `需要关闭阀门` |
| valves | 阀门列表 | `ValveItem[]` | 内置示例 |
| onBack | 返回上一步 | `() => void` | - |
| onExpand | 扩大管阀 | `() => void` | - |
| onValveToggle | 阀门选中切换 | `(valve) => void` | - |
