---
order: 2
nav:
  title: 组件
  path: /components
group:
  title: 导航
  path: /navigation
  order: 2
---

# Tabs 选项卡

驾驶舱面板内时段切换选项卡，参照 Figma 设计稿（`198:17949` / `198:21521`）实现，支持 2 项与 3 项等配置。

## 基本用法

<code src="../demo/tabs.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 选项列表 | `{ key, label }[]` | `[]` |
| value | 当前选中项 key | string | - |
| defaultValue | 默认选中项 key | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onChange | 选中项变化回调 | `(key, item) => void` | - |
