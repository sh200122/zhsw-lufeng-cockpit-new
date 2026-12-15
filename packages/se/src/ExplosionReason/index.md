---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 42
---

# ExplosionReason 爆管原因

基于 Figma 节点 `2329:7445` 实现的 `se` 业务组件。外层复用 `co-MarketingContainer`，中部统计块复用 `ui-Image + ui-Icon + ui-Text`，底部告警卡片列表复用 `co-PipeNetworkCard`，超出可视区后横向滚动。

## 基本用法

<code src="../demo/explosionReason.jsx"></code>

## 复用映射

| Figma 节点 / 图层 | UI 职责 | Code owner | 组件 / 资产 | 说明 |
| --- | --- | --- | --- | --- |
| `2329:7445` | 外层业务容器 | `co` + `se` | `MarketingContainer` | 宽高按 Figma `1568 x 297` 固定 |
| `1073:23491` | 标题、副标题 | `ui` | `Text` | 左上两行文本，沿用营销卡片文字体系 |
| `1073:23034` | 爆管预警次数统计 | `ui` + `se` | `Image` + `Icon` + `Text` + `assets/summaryBg.svg` | 左侧告警底图，本地 SVG 资产 |
| `1073:23043` ~ `1073:23177` | 等级报警卡片列表 | `co` | `PipeNetworkCard` | 直接复用现有级别卡片变体，超出可视区后横向滚动 |
| `1073:23218` | 横向滚动条 thumb | `se` | 局部 wrapper | 宽 `506`、高 `4` 的蓝色滚动条视觉样式 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | string | `分区爆管原因` |
| subTitle | 副标题 | string | Figma 节点默认说明文案 |
| summary | 中部统计 | `{ label?, value?, unit?, icon? }` | 见 `logic.js` |
| items | 卡片数据 | `Array<object>` | 见 `logic.js` |
| model | 完整业务模型 | object | - |
| bodyParams | `listByBody` 直传请求体 | object | - |
| partitionInfo | 分区信息，自动从 `partitionInfo.areaScope.lngLats` 组装 `location` | object | - |
| timeType | 时间粒度，兼容 `year / month / day` | string | `month` |
| timeValue | 查询基准时间 | string \| Date | - |
| startTimeBegin | 直传开始时间，传入后优先于 `timeType + timeValue` | string | - |
| startTimeEnd | 直传结束时间，传入后优先于 `timeType + timeValue` | string | - |
| listParams | 自动请求爆管列表时的查询参数 | object | `{}` |
| requestDisabled | 禁用自动请求 | boolean | `false` |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

## 数据说明

- 组件未传 `model/items` 时，优先按 kanban 真实接口 `listByBody` 自动加载；如果显式传了 `listParams` 且没有 `bodyParams/partitionInfo/timeType/timeValue`，才回退旧 `list` 接口。
- 顶部次数展示总条数；底部卡片全部渲染，超出可视区后横向滚动。
- 归一化逻辑集中在 `logic.js`，会把 `alarmLines / startTime / pressurePointName / pressurePointCode / level / id` 等字段收敛为 `PipeNetworkCard` 所需结构。

## 接口适配表

| 组件字段 | kanban 原接口 | 请求参数映射 | 返回字段映射 |
| --- | --- | --- | --- |
| 顶部次数 | `POST /cloud/zhsw-znfx/api/pipiBurstAlarm/listByBody` | `startTimeBegin/startTimeEnd <- startTimeBegin/startTimeEnd 或 timeType+timeValue`；`location <- partitionInfo.areaScope.lngLats -> POLYGON((lng lat,...))`；固定 `locationSrid=0` | 列表长度 -> `summary.value` |
| 底部卡片 | `POST /cloud/zhsw-znfx/api/pipiBurstAlarm/listByBody` | 同上 | `level -> 卡片等级`；`alarmLines[].alarmLineCode -> title`；`id -> alarmCode`；`startTime -> alarmTime`；`pressurePointName + pressurePointCode -> location` |

## 接口边界

- 当前 `ExplosionReason` 只接基础卡片列表接口。
- `realDataAllList / getById / eCharts` 仍属于后续弹窗联动范围，不在本组件本次接入内。
