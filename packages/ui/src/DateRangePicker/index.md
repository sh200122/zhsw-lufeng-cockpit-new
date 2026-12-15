---
order: 4
nav:
  title: 组件
  path: /components
group:
  title: 表单
  path: /form
  order: 4
---

# DateRangePicker 日期范围选择器

驾驶舱表单日期范围选择器，参照 Figma 设计稿（`1073:8492`）实现。基于 antd `DatePicker.RangePicker`，在样式层覆盖为驾驶舱主题。

## 基本用法

<code src="../demo/dateRangePicker.jsx"></code>

## 无边框样式

卡片标题等场景使用的无边框样式，参照 Figma 设计稿（`1141:6693`）。默认按月选择，格式 `YYYY-MM`，保留原有分隔与日历图标。

<code src="../demo/dateRangePickerPlain.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| variant | 外观样式，`filled` 带背景边框，`plain` 无边框背景 | `'filled' \| 'plain'` | filled |
| label | 标签文案 | ReactNode | - |
| value | 当前值，支持 `[Date, Date]` / `[dayjs, dayjs]` | array | - |
| defaultValue | 默认值 | array | 当月 1 日 ~ 今日（`plain` 为近 12 个月） |
| width | 控件宽度 | number \| string | 280（`plain` 为自适应） |
| format | 日期格式 | string | YYYY-MM-DD（`plain` 为 YYYY-MM） |
| picker | 选择粒度 | `'date' \| 'month' \| 'year'` | date（`plain` 为 month） |
| disableFuture | 是否禁用今日之后的选项 | boolean | true |
| disabledDate | 自定义禁用规则，传入后覆盖 disableFuture | `(current, info) => boolean` | - |
| maxMonths | 限制可选范围跨度（月），选中起始日期后，结束日期只能在 `maxMonths` 个自然月内 | number | - |
| allowClear | 是否允许清除 | boolean | false |
| className | 外层 className | string | - |
| style | 外层样式 | CSSProperties | - |
| onChange | 日期变化回调 | `(dates, dayjsValues, dateStrings) => void` | - |

其余 antd `RangePicker` 属性可通过 spread 传入。
