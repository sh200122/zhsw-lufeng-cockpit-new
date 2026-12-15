---
order: 11
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 通用模块
  path: /general-model
  order: 16
---

# TongHuanInfo 同环比信息

同环比标签与数值展示，参照 Figma 节点 `1073:6394`（标签行）、`1073:6410`（带数值行）实现。

## 基本用法

<code src="../demo/tongHuanInfo.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 同环比数据列表 | `TongHuanInfoItem[]` | - |
| label | 单条模式标题 | ReactNode | - |
| value | 单条模式数值，传入后展示趋势与数值 | number \| string | - |
| trend | 单条模式趋势 | `'up' \| 'down'` | `'up'` |
| type | 单条模式类型，`huanbi` 红点 / `tongbi` 绿点 | `'huanbi' \| 'tongbi'` | - |
| dotType | 指示点颜色 | `'red' \| 'green' \| 'huanbi' \| 'tongbi'` | `'green'` |
| unit | 默认单位 | string | `%` |
| precision | 默认小数位 | number | `1` |
| direction | 列表排列方向 | `'column' \| 'row'` | `'column'` |
| gap | 列表间距 | number | `8` |
| showDivider | 是否展示标签与数值之间的横向连接线 | boolean | `true` |
| trendUpSrc | 上升趋势图标 | string | `assets/up.png` |
| trendDownSrc | 下降趋势图标 | string | `assets/down.png` |
| dotRedSrc | 红色指示点图标 | string | - |
| dotGreenSrc | 绿色指示点图标 | string | - |
| lineRedSrc | 环比横向连接线 | string | `assets/lineRed.svg` |
| lineGreenSrc | 同比横向连接线 | string | `assets/lineGreen.svg` |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |

### TongHuanInfoItem

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 标题文案 | ReactNode | 按 `type` 取环比/同比 |
| value | 数值，不传时仅展示标签行 | number \| string | - |
| trend | 趋势方向 | `'up' \| 'down'` | `'up'` |
| type | 类型 | `'huanbi' \| 'tongbi'` | - |
| dotType | 指示点颜色 | `'red' \| 'green' \| 'huanbi' \| 'tongbi'` | 按 `type` 推断 |
| unit | 单位 | string | 继承组件 `unit` |
| precision | 小数位 | number | 继承组件 `precision` |
| dotSrc | 自定义指示点图标 | string | - |
| trendIconSrc | 自定义趋势图标 | string | - |
| dividerSrc | 自定义横向连接线 | string | - |
| showDivider | 是否展示横向连接线，优先级高于组件级 `showDivider` | boolean | 继承组件 `showDivider` |
| key | 列表 key | string | - |

`trend` 为 `down` 时使用 `down.png`，为 `up` 时使用 `up.png`。
