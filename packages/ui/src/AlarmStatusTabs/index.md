---
order: 3
nav:
  title: 组件
  path: /components
group:
  title: 导航
  path: /navigation
  order: 2
---

# AlarmStatusTabs 报警状态切换

报警记录顶部的待处理 / 已派单 / 已解除 Tab 切换。

## 基本用法

<code src="../demo/alarmStatusTabs.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | Tab 项列表 | `{ key, label }[]` | `[]` |
| value | 当前选中 key | string | - |
| defaultValue | 默认选中 key | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onChange | 切换回调 | `(key, item) => void` | - |
