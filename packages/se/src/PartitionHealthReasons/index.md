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

# PartitionHealthReasons 分区管网健康原因

基于 Figma 节点 `2491:8119` 实现的 `se` 业务组件。外层复用 `co-MarketingContainer`，三个分组标题复用 `co-Subtitle`，顶部六张指标卡复用 `co-PipeHealthCard`，中部排行图复用 `co-HorizontalBarChart`，左下管龄分析复用 `co-PieChart`，右下分析说明区使用 `ui-Image` 与 `ui-Text` 组合本地装饰与富文本。

## 基本用法

<code src="../demo/partitionHealthReasons.jsx"></code>

## 复用映射

| Figma 节点 / 图层 | UI 职责 | Code owner | 组件 / 资产 | 说明 |
| --- | --- | --- | --- | --- |
| `2491:8119` | 外层业务容器 | `co` + `se` | `MarketingContainer` | 宽高按 Figma `1568 x 881` 固定 |
| `1073:23494` | 主标题、副标题 | `co` | `MarketingContainer` header | 使用 special title 变体 |
| `1073:23219` / `1073:23223` / `1073:23227` | 三段分组标题 | `co` + `se` | `Subtitle` + 本地分隔线 wrapper | 仓库实际导出名为 `Subtitle` |
| `1073:23231` | 六张健康指标卡 | `co` | `PipeHealthCard` | 直接复用现有六个 theme |
| `1073:23349` | 健康长度及占比图 | `co` | `HorizontalBarChart` | 仅做 `se` 外层尺寸和间距包装 |
| `1073:23320` | 管龄分析图例环图 | `co` + `se` | `PieChart` + 中心遮罩 wrapper | 保持共享环图组件不改源码 |
| `1510:7448` | 右侧分析说明 | `ui` + `se` | `Image` + `Text` + `assets/*.svg` | 本地重建装饰箭头和示意图 |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 完整业务模型 | object | 内置 Figma 默认模型 |
| partitionId | 分区 ID；传入后启用 kanban 健康度接口链路 | string \| number | - |
| month | 月份参数；传合法 `YYYY-MM` 时直传，未传或非法时回退为 `modelMonth` 接口返回的最大月份 | string | - |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

完整默认模型与归一化逻辑见 `logic.js`。
