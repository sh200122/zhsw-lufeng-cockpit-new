---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 顶部标题
  path: /top-title
  order: 14
---

# TopInfoProgress 排行进度条

排名徽章 + 名称 + 次数 + 底部进度条，支持金 / 蓝两种主题，参照 Figma 节点 `198:21539`、`198:21553` 实现。

## 基本用法

<code src="../demo/topInfoProgress.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| rank | 排名序号 | ReactNode | - |
| label | 名称文案 | ReactNode | - |
| title | 名称文案（`label` 别名） | ReactNode | - |
| value | 次数数值 | ReactNode | - |
| unit | 次数单位 | ReactNode | `次` |
| progress | 进度百分比 | `number`（0-100） | `0` |
| theme | 主题 | `gold` \| `blue` | `gold` |
| trackBgSrc | 进度轨道图地址 | string | - |
| fillSrc | 进度填充图地址 | string | - |
| markerSrc | 进度端点标记图地址 | string | - |
| rankBadgeSrc | 排名徽章图地址 | string | - |
| className | 容器 className | string | - |
| style | 容器样式 | CSSProperties | - |
