---
order: 3
nav:
  title: 组件
  path: /components
group:
  title: 表单
  path: /form
  order: 4
---

# DatePicker 日期选择器

驾驶舱表单日期选择器，参照 Figma 设计稿（`198:22947`）实现。基于 antd `DatePicker` / `Select`，在样式层覆盖为驾驶舱主题。

## 基本用法

<code src="../demo/datePicker.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 标签文案 | ReactNode | - |
| value | 当前值，支持 Date / dayjs | Date \| dayjs | - |
| defaultValue | 默认值 | Date \| dayjs | 当日 / 当月 / 当年 |
| picker | 粒度：`year` / `month` / `day`；传入后固定粒度并隐藏左侧切换下拉 | string | - |
| defaultPicker | 默认粒度 | string | year |
| pickerOptions | 粒度选项 | `{ key, label }[]` | 年 / 月 / 日 |
| variant | 外观样式，`filled` 带背景边框，`plain` 无边框背景 | `'filled' \| 'plain'` | filled |
| width | 控件宽度 | number \| string | 201（`plain` 为自适应） |
| disableFuture | 是否禁用今日/今月/今年之后的选项 | boolean | true |
| disabledDate | 自定义禁用规则，传入后覆盖 disableFuture | `(current) => boolean` | - |
| className | 外层 className | string | - |
| style | 外层样式 | CSSProperties | - |
| onChange | 日期变化回调 | `(date, dayjsValue) => void` | - |
| onPickerChange | 粒度变化回调 | `(picker) => void` | - |
