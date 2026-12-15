---
order: 5
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 系统模块
  path: /system-moudle
  order: 5
---

# SystemMoudle 系统模块

竖排文字系统模块标签，支持大、中、小三种尺寸。左右为自上而下渐隐的描边，无上下边框，参照 Figma `198:13637`。

## 基本用法

<code src="../demo/systemMoudle.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| lines | 竖排文本行，每行一个字符串 | string[] | - |
| text | 文本内容；含换行符时按行拆分，否则按单字拆分 | string | - |
| size | 尺寸 | `large` \| `medium` \| `small` | `large` |
| bgSrc | 自定义背景图地址 | string | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
| onClick | 点击回调 | (event) => void | - |

### 尺寸说明

| size | 高度 | 适用场景 |
| --- | --- | --- |
| large | 130px | 六字模块，如「智慧营销管理」 |
| medium | 111px | 五行模块，如「DMA漏损识别」 |
| small | 92px | 三行模块，如「管网GIS」 |
