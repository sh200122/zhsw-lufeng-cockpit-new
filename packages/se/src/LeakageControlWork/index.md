---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 43
---

# LeakageControlWork 漏损控制工作

基于 Figma 节点 `2553:8361` 实现的 `se` 业务组件。顶部总标题复用 `co-Container`，分组分隔条由 `se` 本地实现，顶部两张指标卡复用 `co-FactorLeakage`，底部工单卡复用 `co-PipeNetworkCard`。默认自动拉取近一年抢维修统计和近 7 天管网维修工单；传入 `model` 时使用外部模型。

## 基本用法

<code src="../demo/leakageControlWork.jsx"></code>

## 复用映射

| Figma 节点 / 层 | UI 责任 | 代码归属 | 复用组件 / 实现 | 说明 |
| --- | --- | --- | --- | --- |
| `1073:6081` | 总标题 | `co` | `Container` | 复用共享标题容器实现 |
| `1305:34613` | 累计使用物资 | `co` | `FactorLeakage` | 复用 `blue` 大尺寸指标卡 |
| `1305:34628` | 累计使用物资金额 | `co` | `FactorLeakage` | 复用 `cyan` 大尺寸指标卡 |
| `1305:34614` / `1305:34629` | 分组分隔标题 | `se` + `ui` | 本地 divider + `Text` | 严格按 Figma 尺寸组合 |
| `1305:34481` / `1305:34531` | 工单卡片 | `co` | `PipeNetworkCard` | 复用默认态 `incomplete/completed` 卡片 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 展示模型 | object | 内置 Figma 默认模型 |
| autoFetch | 未传 `model` 时是否自动请求真实接口 | boolean | true |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

## 数据模型

```text
{
  title,
  sectionTitles: {
    metrics,
    workOrders
  },
  metrics: [
    { key, label, value, unit, theme, icon, iconSrc },
    { key, label, value, unit, theme, icon, iconSrc }
  ],
  workOrders: [
    { key, time, theme, category, description, statusLabel },
    { key, time, theme, category, description, statusLabel }
  ]
}
```
