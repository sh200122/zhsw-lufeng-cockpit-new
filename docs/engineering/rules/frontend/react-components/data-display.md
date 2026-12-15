# 数据显示组件

## VtxDatagrid 数据表格

基于 antd Table 二次封装的核心组件。默认添加：工具栏（刷新、列密度、列设置）、自适应容器高度、序号列。

```jsx
import { VtxDatagrid } from '@vtx/components';

<VtxDatagrid
  columns={[
    { title: '名称', dataIndex: 'name', key: 'name' },
    { title: '状态', dataIndex: 'status', key: 'status' },
    {
      title: '操作',
      key: 'action',
      renderButtons: (text, record, index) => [
        { name: '编辑', onClick: () => handleEdit(record) },
        { name: '查看', onClick: () => handleView(record) },
        {
          name: '删除',
          popconfirm: {
            title: '确认删除？',
            confirm: () => handleDelete(record),
          },
        },
      ],
    },
  ]}
  dataSource={list}
  rowKey="id"
  toolbar
  autoFit
  indexColumn
  columnResizable
/>
```

### API: VtxDatagrid

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| toolbar | 显示工具栏 | boolean | true |
| toolbarTilte | 工具栏标题 | string\|ReactNode | 查询结果 |
| toolbarClassName | 工具栏类名 | string | - |
| uniqueKey | 表格唯一标识 | string | - |
| buttonGroup | 按钮块 | ReactNode | - |
| refreshIconVisible | 刷新按钮可见 | boolean | true |
| hideColumnHeight | 隐藏列密度 | boolean | false |
| hideColumnSetting | 隐藏列设置 | boolean | false |
| defaultVisibleColumnKeys | 默认显示列 | string[] | - |
| visibleColumnKeys | 受控显示列 | string[] | - |
| columnResizable | 可伸缩列 | boolean | false |
| indexColumn | 显示序号 | boolean | true |
| indexTitle | 序号标题 | string | 序号 |
| indexFixed | 序号固定 | boolean\|string | false |
| indexWidth | 序号列宽 | number | 70 |
| startIndex | 序号起始值 | number | 1 |
| autoFit | 自适应高度 | boolean | true |
| headFootHeight | 表头表尾高度和 | number | 115 |
| emptyText | 空数据文本 | string\|ReactNode | 暂无数据 |
| onRefresh | 刷新回调 | function | - |
| onVisibleColumnsChange | 列设置变化回调 | function(keys) | - |
| onRowSelectionClear | 清空选择回调 | function | - |
| hideSelectionClear | 隐藏清空按钮 | boolean | false |

### columns 额外字段

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| renderButtons | 操作按钮渲染函数 | `(text,record,index)=>buttonConfig[]` | - |
| renderButtonsVisibleNum | 默认显示按钮数 | number | 4 |

### buttonConfig

```js
{
  name: '编辑',             // 按钮文字
  onClick: ()=>{},          // 点击回调
  visible: true,            // 是否显示
  popconfirm: {             // 气泡确认（可选）
    title: '确认删除？',
    confirm: () => {},
  },
}
```

---

## VtxTree 树形控件

基于 antd Tree 封装，支持搜索、多选、复选、菜单按钮。

```jsx
import { VtxTree } from '@vtx/components';

const treeData = [
  { title: '节点1', key: '1', children: [
    { title: '节点1-1', key: '1-1' },
  ]},
];

<VtxTree
  treeData={treeData}
  checkable
  multiple
  showSearch
  searchPlaceholder="请输入关键字"
  onClick={({key, treeNode, selectedKeys}) => console.log(key)}
  onCheck={({key, checkedKeys}) => console.log(checkedKeys)}
  renderMenuList={(node) => [
    { label: '新增子节点', onClick: () => addNode(node) },
    { label: '删除', onClick: () => deleteNode(node) },
  ]}
  maxButtonCount={3}
/>
```

### API: VtxTree

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| treeData | 树数据 | Array | - |
| multiple | 支持多选 | boolean | false |
| selectedKeys | 选中节点keys | string[] | - |
| defaultExpandAll | 默认展开全部 | boolean | - |
| expandedKeys | 展开的节点keys | string[] | - |
| autoExpandParent | 自动展开父节点 | boolean | false |
| checkable | 开启复选 | boolean | false |
| checkStrictly | 父子不关联 | boolean | false |
| checkedKeys | 选中复选框的节点 | string[] | - |
| onClick | 点击事件 | Function | - |
| onCheck | 复选事件 | Function | - |
| onExpand | 展开收起事件 | Function | - |
| onRightClick | 右击事件 | Function | - |
| onDblClick | 双击事件 | Function | - |
| beforeCheck | 勾选前判断 | `(node)=>boolean` | - |
| showSearch | 显示搜索框 | boolean | true |
| searchPlaceholder | 搜索提示 | string | '请输入要查询的关键字' |
| disableCheckboxAll | 禁用全部checkbox | boolean | false |
| titleClassName | 节点样式 | `(node)=>string` | - |
| renderMenuList | 菜单按钮 | `(node)=>menuItems[]` | - |
| maxButtonCount | 最大按钮数 | number | 3 |

### TreeNode

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| title | 节点名称 | string | - |
| key | 节点id | string | - |
| children | 子节点 | Array | [] |
| chkDisabled | 禁用checkbox | boolean | - |
| selectable | 可点击选中 | boolean | true |
| icon | 图标地址 | string | - |

### ref 方法

- `clearSearch()` -- 清空搜索
- `expandAll()` -- 展开全部
- `collapseAll()` -- 收起全部

---

## VtxZtree 树形控件 (zTree)

基于 zTree 实现，适合大量树节点场景。API 与 VtxTree 类似。

```jsx
import { VtxZtree } from '@vtx/components';
<VtxZtree treeData={treeData} checkable showSearch />
```

---

## VtxImage 图片

支持缩略图、预览、画廊、空值和错误处理。

```jsx
import { VtxImage } from '@vtx/components';

// 基本用法
<VtxImage src="/path/to/image.jpg" thumb="/path/to/thumb.jpg" />

// 画廊
<VtxImage.PreviewGroup onIndexChange={(index) => console.log(index)}>
  <VtxImage src="/img1.jpg" />
  <VtxImage src="/img2.jpg" />
</VtxImage.PreviewGroup>
```

### API: VtxImage

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| src | 图片路径 | string | - |
| thumb | 缩略图路径 | string | - |
| alt | 替代文本 | string | - |
| aspectFit | 缩放填充 | boolean | false |
| preview | 图片查看 | boolean | true |
| emptyImageSrc | 空值默认图 | string | - |
| errorImageSrc | 出错默认图 | string | - |
| emptyText | 空值文本 | string | 暂无图片 |
| errorText | 出错文本 | string | 图片出错 |
| className | 类名 | string | - |
| onClick | 点击回调 | function | - |
| showTool | 展示工具栏(旋转) | boolean | false |

### 全局配置

```js
VtxImage.setImageConfig({
  emptyImageSrc: '/empty.png',
  errorImageSrc: '/error.png',
  emptyText: '暂无图片',
  errorText: '图片出错',
});
```

---

## VtxEllipsisText 溢出文本

超出宽度自动省略，hover 显示 Tooltip。

```jsx
import { VtxEllipsisText } from '@vtx/components';
<VtxEllipsisText maxWidth={200}>{longText}</VtxEllipsisText>
```

---

## VtxStatisticsColumn 统计栏

```jsx
import { VtxStatisticsColumn } from '@vtx/components';

<VtxStatisticsColumn
  items={[
    { label: '总数', value: 1200 },
    { label: '在线', value: 980 },
    { label: '离线', value: 220 },
  ]}
/>
```

---

## VtxRpsFrame 报表容器

```jsx
import { VtxRpsFrame } from '@vtx/components';
<VtxRpsFrame url="/report/dashboard" width="100%" height={600} />
```
