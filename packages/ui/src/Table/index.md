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

# Table 表格

驾驶舱表单表格，参照 Figma 设计稿（`1073:8405`）实现。基于 antd `Table`，在样式层覆盖为驾驶舱主题。

## 基本用法

<code src="../demo/table.jsx"></code>

## API

除以下默认值外，其余 props 与 [antd Table](https://ant.design/components/table-cn) 保持一致。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| pagination | 是否展示分页。传 `true` 时默认每页 10 条；传 `object` 时与默认配置合并，可覆盖 `pageSize` 等 | boolean \| object | false |
| showSorterTooltip | 是否展示排序 tooltip | boolean | false |
| rowClassName | 行 className，组件会自动叠加斑马纹样式 | string \| `(record, index, indent) => string` | - |
| className | 表格 className | string | - |

组件默认开启奇偶行背景色，表头支持排序图标样式。可通过 columns 配置 `sorter` 启用列排序。
