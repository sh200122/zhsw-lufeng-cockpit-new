---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 9
---

# PrecisionMarketingAI 营销数字助手

精准营销 AI 助手侧栏面板，参照 Figma 节点 `1141:12343` 实现。

| 视图 | 组件 | Figma 节点 |
| --- | --- | --- |
| 建议面板 | `PrecisionMarketingAIContent` | `1141:12343` |
| 容器 | `PrecisionMarketingAIPanel` | `1141:12343`（含机器人 `1141:12346`） |

## 交互演示

<code src="../demo/precisionMarketingAI.jsx"></code>

## PrecisionMarketingAIPanel

推荐使用容器组件，提供机器人入口与面板开关。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | `string` | `Hi, 我是你的营销数字Ai助手` |
| suggestions | 建议文案段落 | `string[]` | 内置示例 |
| onClose | 关闭面板 | `() => void` | - |

## PrecisionMarketingAIContent

内容视图，包含标题、建议气泡与关闭按钮。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 面板标题 | `string` | `Hi, 我是你的营销数字Ai助手` |
| suggestions | 建议文案段落 | `string[]` | 内置示例 |
| showRobot | 是否展示机器人 | `boolean` | `true` |
| onClose | 关闭回调 | `() => void` | - |
