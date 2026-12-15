---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 报警记录
  path: /alarm-record
  order: 13
---

# AlarmRecordItem 报警记录卡片

报警列表单条卡片，支持红 / 橙 / 蓝主题及派单、解除操作。

## 基本用法

<code src="../demo/alarmRecordItem.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| typeLabel | 报警类型文案 | ReactNode | - |
| monitorPoint | 所属监测点 | ReactNode | - |
| message | 报警描述 | ReactNode | - |
| theme | 主题色 | `red` \| `orange` \| `yellow` \| `blue` | `blue` |
| actions | 操作按钮 | `{ key?, label }[]` | `[]` |
| onAction | 操作点击回调 | `(action) => void` | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
