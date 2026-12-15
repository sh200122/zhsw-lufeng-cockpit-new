---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 高效经营
  path: /efficient-marketing
  order: 41
---

# BusinessPerformance 经营成效

基于 Figma 节点 `2509:7454`（内容区 `1073:5939`）实现的 `se` 业务组件。外层复用 `co-Container`，上方两个指标复用 `co-FactorCircleWave`（`blue` 主题），左下环比复用 `co-TongHuanInfo`（`showDivider={false}`），右下连续稳定天数使用 `ui-Text` 组合。

## 基本用法

<code src="../demo/businessPerformance.jsx"></code>

## 复用映射

| Figma 区域 | 组件 |
| --- | --- |
| 标题栏 | `Container` |
| 吨水药耗 / 出厂余氯达标率 | `FactorCircleWave`（`blue` 主题，图标 `dsyh` / `ccyldbl`） |
| 环比 | `TongHuanInfo`（`showDivider={false}`） |
| 连续稳定天数 | `Text` |

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model | 业务模型 | object | 内置 Figma 静态模型 |
| className | 根节点 className | string | - |
| style | 根节点样式 | object | - |

完整默认模型与归一化逻辑见 `logic.js`。
