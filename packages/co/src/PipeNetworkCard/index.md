---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 管网
  path: /pipe-network
  order: 17
---

# PipeNetworkCard 管网卡片

管网工单/报警信息卡片。默认模式支持未完成、已完成两种主题；传入 `level` 后切换为级别卡片，参照 Figma 节点 `1305:34567`（工单）与 `1073:23043`（级别）实现。

## 基本用法

<code src="../demo/pipeNetworkCard.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| time | 默认模式时间标题 | ReactNode | - |
| title | 时间标题（`time` 别名） | ReactNode | - |
| datetime | 时间标题（`time` 别名） | ReactNode | - |
| theme | 默认模式主题 | `incomplete` \| `completed` | `incomplete` |
| level | 级别，传入后切换级别卡片 | `1` \| `2` \| `3` \| `level1` \| `level2` \| `level3` \| `一级` \| `二级` \| `三级` | - |
| variant | 卡片变体，传 `level` 可省略 | `default` \| `level` | 按 `level` 推断 |
| statusLabel | 状态/级别文案 | ReactNode | 按主题取默认值 |
| items | 信息行 | `{ key?, label, value, valueType? }[]` | 见 demo |
| category | 工单类别（默认模式快捷字段） | ReactNode | - |
| description | 问题描述（默认模式快捷字段） | ReactNode | - |
| pipelineTitle | 级别模式完整标题 | ReactNode | - |
| pipelinePrefix | 级别模式标题前缀 | string | `管线(` |
| pipelineName | 级别模式管线名称 | ReactNode | - |
| name | 管线名称（`pipelineName` 别名） | ReactNode | - |
| alarmCode | 报警编号 | ReactNode | - |
| code | 报警编号（`alarmCode` 别名） | ReactNode | - |
| alarmTime | 报警时间 | ReactNode | - |
| alarmLocation | 报警位置 | ReactNode | - |
| location | 报警位置（`alarmLocation` 别名） | ReactNode | - |
| dotSrc | 级别标签圆点图标 | string | 按级别取默认图标 |
| cardBgSrc | 卡片背景图 | string | `assets/cardBg.svg` |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |

### 默认模式主题别名

`theme` 也支持 `red` / `green` / `unfinished` / `done` 作为别名。

### 级别模式说明

- 顶部展示管线标题，右上角标签带圆点图标与级别文案（一级 / 二级 / 三级）
- 第一行并排展示报警编号与时间，第二行展示报警位置
- 三级卡片背景与其他级别一致，标签为黄主题
