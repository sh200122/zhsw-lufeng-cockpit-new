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

# LeakageInfo 漏损信息

漏损率 / 产销差率指标展示，参照 Figma 节点 `1073:8785`、`1073:8799` 实现，支持蓝色、绿色两种主题。

## 基本用法

<code src="../demo/leakageInfo.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| theme | 主题 | `blue` \| `green` | `blue` |
| label | 指标名称 | ReactNode | 按主题取默认值 |
| value | 指标数值 | number \| string | - |
| unit | 单位 | ReactNode | `%` |
| iconSrc | 图标地址，优先级最高 | string | - |
| blueIconSrc | 蓝色主题图标 | string | `assets/blueIcon.png` |
| greenIconSrc | 绿色主题图标 | string | `assets/greenIcon.png` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### 主题说明

| theme | 默认标题 | 图标 | 数值渐变 |
| --- | --- | --- | --- |
| `blue` | 漏损率 | `blueIcon.png` | 白 → `#009dff` |
| `green` | 产销差率 | `greenIcon.png` | 白 → `#12ff7c` |

### 主题别名

`theme` 也支持 `leakage` / `diff` / `漏损率` / `产销差率` 等别名。
