---
order: 5
nav:
  title: 组件
  path: /components
group:
  title: 导航
  path: /navigation
  order: 2
---

# SpecialTopicTabs 专题选项卡

地图专题横向 Tab 切换，参照 Figma 设计稿（`198:21633`）实现。

## 基本用法

<code src="../demo/specialTopicTabs.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 选项列表 | `{ key, label }[]` | `[]` |
| value | 当前选中项 key | string | - |
| defaultValue | 默认选中项 key | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onChange | 选中项变化回调 | `(key, item) => void` | - |
