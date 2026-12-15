---
order: 1
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 管网
  path: /pipe-network
  order: 17
---

# PipeHealthCard 管网健康卡片

管网健康指标卡片，支持六种主题，参照 Figma 节点 `1073:23231` 实现。

## 基本用法

<code src="../demo/pipeHealthCard.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 主题 | `supply` \| `severe` \| `moderate` \| `lightAging` \| `subHealth` \| `healthy` | `supply` |
| label | 指标名称 | ReactNode | 按主题取默认值 |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | `km` |
| circleBgSrc | 底座图标 | string | `assets/circleBg.svg` |
| pipeSrc | 管线图标 | string | 内置渐变 mask |
| bottomBgSrc | 底部光效背景 | string | `assets/bottomBg.png` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### 主题说明

| theme | 默认标题 | 说明 |
| --- | --- | --- |
| `supply` | 供水管线长度 | 蓝色 |
| `severe` | 重度老化管线 | 红色 |
| `moderate` | 中度老化管线长 | 橙色 |
| `lightAging` | 轻度老化管线长度 | 浅蓝 |
| `subHealth` | 亚健康管线长度 | 青色 |
| `healthy` | 健康管线长度 | 绿色 |

### 主题别名

`theme` 也支持 `blue` / `red` / `orange` / `cyan` / `green` 等别名映射到对应主题。
