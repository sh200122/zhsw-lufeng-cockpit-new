# 布局组件

## VtxPageLayout 页面布局

页面级布局容器，提供标题、内容、操作区等区块。

```jsx
import { VtxPageLayout } from '@vtx/components';

<VtxPageLayout title="页面标题">
  {/* 内容 */}
</VtxPageLayout>
```

### API: VtxPageLayout.Page

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| className | 类名 | string | - |
| style | 样式 | object | - |
| space | 内间距 | number\|string | - |
| title | HTML title | string | - |

### API: VtxPageLayout.Content

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| className | 类名 | string | - |
| style | 样式 | object | - |
| space | 内间距 | number\|string | - |
| top | 顶部边缘 | number | - |
| scrollY | Y轴可滚动 | boolean | false |
| relative | 相对定位 | boolean | false |
| height | 高度 | number | - |

### API: VtxPageLayout.ButtonWrap

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| className | 类名 | string | - |
| style | 样式 | object | - |
| space | 内间距 | number\|string | - |
| top | 顶部边缘 | number | - |

### API: VtxPageLayout.TableWrap

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| className | 类名 | string | - |
| style | 样式 | object | - |
| space | 内间距 | number\|string | - |
| top | 顶部边缘 | number | - |
| relative | 相对定位 | boolean | false |
| height | 高度 | number | - |

---

## VtxFormLayout 表单布局

基于 Antd Form 的表单布局组件，支持分组、详情查看模式等。

```jsx
import { VtxFormLayout } from '@vtx/components';
import { Input, Select, DatePicker } from 'antd';

const formItems = [
  { label: '名称', field: 'name', Component: <Input />, rules: [{ required: true }] },
  { label: '状态', field: 'status', Component: <Select options={opts} /> },
  { label: '日期', field: 'date', Component: <DatePicker />, weights: 2 },
];

<VtxFormLayout
  cols={2}
  labelColSpan={8}
  formItems={formItems}
  onFinish={(values) => console.log(values)}
/>
```

### API: VtxFormLayout

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| cols | 几列布局 | number | 2 |
| labelColSpan | label标签栅格占位格数 | number | 8 |
| mode | 查看模式 `mode="view"` | string | - |
| layout | 布局方向 `vertical` \| `horizontal` | string | vertical |
| card | 内部存在卡片时为true | boolean | false |
| skeleton | 骨架屏配置 | SkeletonProps | - |

### API: VtxFormLayout.FormItem

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| label | 标签文本 | string\|ReactNode | - |
| weights | 权重，占 cols 几列 | number | 1 |
| inline | 行内布局 | boolean | false |
| hideTooltip | 隐藏label的tooltip | boolean | false |
| disableHtmlFor | 禁用label触发聚焦 | boolean | true |

### API: VtxFormLayout.Card

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 卡片标题 | string\|ReactNode | - |
| expand | 默认展开 | boolean | - |
| extra | 自定义图标 | ReactNode | - |
| onExpandChange | 展开收起回调 | function(expand) | - |

### API: VtxFormLayout.Pane

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 窗格标题 | string\|ReactNode | - |

---

## VtxSearch 查询布局

根据配置自动渲染CRUD查询条件排版。

```jsx
import { VtxSearch } from '@vtx/components';
import { Input, Select } from 'antd';

const searchItems = [
  { label: '名称', field: 'name', Component: <Input /> },
  { label: '状态', field: 'status', Component: <Select options={statusOpts} /> },
];

<VtxSearch
  config={searchItems}
  onSearch={(values) => fetchData(values)}
  onReset={() => resetData()}
/>
```

### API: VtxSearch

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| config | 搜索条件配置数组 | Array | [] |
| gridWeight | 搜索条件占位权重 | Array[number] | [] |
| onConfirm | 确认回调 | function | - |
| onClear | 清空回调 | function | - |
| confirmText | 确认按钮文字 | string | 确认 |
| clearText | 清空按钮文字 | string | 重置 |
| showAll | 展示所有条件 | boolean | false |
| isConfirmButton | 展示确认按钮 | boolean | true |
| isClearButton | 展示清空按钮 | boolean | true |
| isMoreButton | 显示更多按钮 | boolean | true |
| labelWidth | 条件名宽度 | number | 84 |
| renderButtons | 自定义按钮块 | ReactNode | - |
| layout | 布局方向 | `'horizonal'` \| `'vertical'` | horizonal |
| column | 一行显示列数 | `{lg, md, sm}` | `{lg:4, md:3, sm:2}` |
| onToggleShow | 展开收起回调 | function(height) | - |

---

## VtxScrollableRow 可横向滚动行

```jsx
import { VtxScrollableRow } from '@vtx/components';
<VtxScrollableRow>
  <div>内容...</div>
</VtxScrollableRow>
```

---

## VtxSplitPane 可拖拽分割面板

```jsx
import { VtxSplitPane } from '@vtx/components';
<VtxSplitPane>
  <div>左侧面板</div>
  <div>右侧面板</div>
</VtxSplitPane>
```
