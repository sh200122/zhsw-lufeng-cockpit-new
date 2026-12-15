---
order: 8
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# InfoCard 信息卡片

科幻边框信息卡片，参照 Figma 节点 `1141:9532` 实现。

## 基本用法

<code src="../demo/infoCard.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| children | 卡片内容 | ReactNode | - |
| content | 卡片内容，与 `children` 等价 | ReactNode | - |
| frameSrc | 自定义顶部边框背景 | string | 内置 `topBottom.png` |
| bottomFrameSrc | 自定义底部边框背景 | string | 内置 `bottomMask.png` |
| bodyClassName | 内容区 className | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

数字部分可使用 `co-info-card-num` 类名以应用 `D-DIN Exp` 字体。
