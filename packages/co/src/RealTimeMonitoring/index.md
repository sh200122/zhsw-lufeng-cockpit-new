---
order: 12
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用模块
  path: /general-model
  order: 16
---

# RealTimeMonitoring 实时监测

实时监测指标行展示，支持蓝色、绿色、金色三种主题，参照 Figma 节点 `1073:5980` 实现。

## 基本用法

<code src="../demo/realTimeMonitoring.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 监测数据列表 | `RealTimeMonitoringItem[]` | - |
| label | 单条模式标题 | ReactNode | - |
| value | 单条模式数值 | number \| string | - |
| unit | 单条模式单位 | ReactNode | - |
| theme | 默认主题色 | `blue` \| `green` \| `gold` | `blue` |
| gap | 列表间距 | number | `12` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### RealTimeMonitoringItem

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | - |
| theme | 主题色 | `blue` \| `green` \| `gold` | 继承组件 `theme` |
| key | 列表 key | string | - |
