---
order: 5
nav:
  title: 组件
  path: /components
group:
  title: 表单
  path: /form
  order: 4
---

# GDTable 管道表格

驾驶舱管道对比表格，参照 Figma 设计稿（`1073:21364`）实现。基于 antd `Table`，默认无表头，支持行标签与蓝 / 青 / 绿渐变数值列。

## 基本用法

<code src="../demo/gdTable.jsx"></code>

## API

除以下默认值外，其余 props 与 [antd Table](https://ant.design/components/table-cn) 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| labelField | 行标签字段名 | string | label |
| columns | 列配置，数值列可通过 `variant` 指定渐变样式 | `ColumnsType` | 根据 dataSource 自动生成 |
| dataSource | 表格数据 | array | - |
| showHeader | 是否展示表头 | boolean | true |
| pagination | 是否展示分页 | boolean \| object | false |
| showSorterTooltip | 是否展示排序 tooltip | boolean | false |
| className | 表格 className | string | - |

### columns.variant

| 值 | 说明 |
| --- | --- |
| label | 行标签列，白色 16px 文案 |
| blue | 浅蓝渐变数值 |
| cyan | 青色渐变数值 |
| green | 绿色渐变数值 |

未传 `columns` 时，组件会读取 `dataSource` 中除 `key`、`labelField` 外的字段，并按顺序应用 blue / cyan / green 渐变样式。列主题背景色仅作用于表体，表头保持透明。
