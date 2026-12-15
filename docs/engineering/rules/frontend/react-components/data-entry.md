# 数据录入组件

## VtxInput 输入框

基于 antd Input 扩展：默认字数显示、特殊字符过滤、去除首尾空格。

```jsx
import { VtxInput } from '@vtx/components';

<VtxInput
  showCount
  maxLength={32}
  trim
  specialCharactersFilter
  onChange={(e) => console.log(e.target.value)}
/>
```

### API: VtxInput

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| showCount | 显示字数统计 | boolean | false |
| maxLength | 最大输入长度 | number | 32 |
| trim | 过滤两边空格 | boolean | true |
| specialCharactersFilter | 过滤特殊字符 | boolean\|`{include, exclude}` | true |

### VtxInput.TextArea

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| showCount | 字数统计 | boolean | true |
| maxLength | 最大长度 | number | 200 |

---

## VtxSelect 选择器

基于 antd Select 扩展：默认开启模糊搜索、多选最多显示2个tag（每个最长5字符）、新增全选功能。

```jsx
import { VtxSelect } from '@vtx/components';

// 单选
<VtxSelect
  options={[{label: '选项1', value: 1}, {label: '选项2', value: 2}]}
  onChange={(value) => console.log(value)}
/>

// 多选（含全选按钮）
<VtxSelect
  mode="multiple"
  options={options}
  selectAll
  maxTagCount={2}
  maxTagTextLength={5}
/>
```

### API: VtxSelect

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| value | 选中项 | string\|string[]\|number\|number[] | - |
| mode | 多选模式 | `'multiple'`\|`'tags'` | - |
| onChange | 选中变化回调 | function(value, option) | - |
| maxTagCount | 最多显示tag数 | number | 2 |
| maxTagTextLength | tag最大字数 | number | 5 |
| maxTagPlaceholder | 隐藏tag提示 | ReactNode/function | ... |
| selectAll | 显示全选（多选） | boolean | true |
| selectSearchAll | 全选只选搜索结果 | boolean | true |
| defaultBindBodyToPopupContainer | 菜单渲染到body | boolean | true |
| showSearch | 模糊搜索 | boolean | true (默认) |

---

## VtxDatePicker 日期选择器

基于 antd DatePicker 扩展：value 同时支持 moment 和 string、封装 YearPicker、支持最早/最晚可选时间。

```jsx
import { VtxDatePicker, VtxRangePicker, VtxYearPicker } from '@vtx/components';

<VtxDatePicker
  value="2024-01-01"
  earliestSelectableDate="2020-01-01"
  latestSelectableDate="2025-12-31"
  onChange={(date, dateString) => console.log(dateString)}
/>

<VtxRangePicker
  value={["2024-01-01", "2024-06-30"]}
  onChange={(dates, dateStrings) => console.log(dateStrings)}
/>

<VtxYearPicker
  value={"2024"}
  format="YYYY"
  onChange={(date, dateString) => console.log(dateString)}
/>
```

### API: VtxDatePicker

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| value | 日期值 | moment\|string | - |
| earliestSelectableDate | 最早可选时间 | string | - |
| latestSelectableDate | 最晚可选时间 | string | - |

VtxWeekPicker、VtxMonthPicker、VtxRangePicker API 类似。

---

## VtxTimePicker 时间选择器

```jsx
import { VtxTimePicker } from '@vtx/components';
<VtxTimePicker onChange={(time, timeString) => console.log(timeString)} />
```

---

## VtxUpload 上传

基于 antd Upload 扩展：默认文件大小5M限制、支持查看模式、文件/视频预览、单/多文件模式、拖拽模式。

```jsx
import { VtxUpload } from '@vtx/components';

<VtxUpload
  action="/api/upload"
  mode="multiple"
  maxNum={5}
  maxFileSize={5 * 1024 * 1024}
  accept=".pdf,.doc,.docx"
  onSuccess={(response) => console.log('上传成功', response)}
  onRemove={(file) => console.log('移除', file)}
/>
```

### API: VtxUpload

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| isDragger | 拖拽模式 | boolean | false |
| draggerConfig | 拖拽配置 | `{img, mainText, subText}` | - |
| mode | 上传模式 | `'single'`\|`'multiple'` | single |
| viewMode | 查看模式 | boolean | false |
| useThumbnail | 使用缩略图 | boolean | true |
| crop | 上传前裁剪 | boolean | false |
| customizedButton | 自定义按钮 | ReactNode | - |
| maxFileSize | 单文件最大(字节) | number | 5242880 |
| maxNum | 最大上传数量 | number | - |
| action | 上传地址 | string\|function | `/cloudFile/common/uploadFile` |
| downloadUrl | 下载地址 | string | `/cloudFile/common/downloadFile?id=` |
| thumbnailUrl | 缩略图地址 | string | - |
| previewUrl | 预览地址 | string | - |

---

## VtxExport 导出

带 loading 状态的导出按钮，支持导出选中行/当前页/全部。

```jsx
import { VtxExport } from '@vtx/components';

<VtxExport
  downloadURL="/api/export"
  getExportParams={(type) => ({ exportType: type, ids: selectedIds })}
  afterExport={() => message.success('导出成功')}
  timeout={10000}
/>
```

### API: VtxExport

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| exportText | 按钮文字 | string | '导出' |
| rowButton | 显示导出选中项 | boolean | true |
| pageButton | 显示导出当前页 | boolean | true |
| allButton | 显示导出全部 | boolean | true |
| downloadURL | 导出URL | string | - |
| getExportParams | 获取参数 | function(type) | - |
| afterExport | 完成后回调 | function | - |
| timeout | 超时(ms) | number | 10000 |
| headers | 额外请求头 | object | - |

---

## VtxExportAsync 异步导出

轮询下载模式的大数据量导出。

```jsx
import { VtxExportAsync } from '@vtx/components';

<VtxExportAsync
  downloadURL="/api/export/async"
  pollingURL="/api/export/status"
  getExportParams={() => ({ query: params })}
/>
```

---

## VtxImport / VtxImport2 导入

```jsx
import { VtxImport, VtxImport2 } from '@vtx/components';

// VtxImport: 基础导入
<VtxImport url="/api/import" onSuccess={() => message.success('导入成功')} />

// VtxImport2: 支持模板下载
<VtxImport2
  url="/api/import"
  templateUrl="/api/template/download"
  onSuccess={() => message.success('导入成功')}
/>
```

---

## VtxCombogrid 数据表格下拉框

```jsx
import { VtxCombogrid } from '@vtx/components';

<VtxCombogrid
  url="/api/data"
  columns={[
    { title: '名称', dataIndex: 'name' },
    { title: '编码', dataIndex: 'code' },
  ]}
  valueField="id"
  displayField="name"
  onChange={(value) => console.log(value)}
/>
```

---

## VtxColorPicker 颜色选择器

```jsx
import { VtxColorPicker } from '@vtx/components';

<VtxColorPicker
  value="#1890ff"
  onChange={(color) => console.log(color)}
  presetColors={['#1890ff', '#f5222d', '#52c41a', '#faad14']}
/>
```

---

## VtxEditor 富文本编辑器 (braft-editor)

```jsx
import { VtxEditor } from '@vtx/components';

<VtxEditor
  value={htmlContent}
  onChange={(content) => setHtmlContent(content)}
/>
```

---

## VtxWangEditor 富文本编辑器 (@wangeditor/editor v5)

```jsx
import { VtxWangEditor } from '@vtx/components';

<VtxWangEditor
  value={htmlContent}
  onChange={(editor) => setHtmlContent(editor.getHtml())}
/>
```

---

## VtxTreeSelect 树形下拉选择器

```jsx
import { VtxTreeSelect } from '@vtx/components';

<VtxTreeSelect
  treeData={treeData}
  value={selectedValue}
  onChange={(value) => console.log(value)}
/>
```

---

## VtxZtreeSelect 树形选择器 (zTree)

基于 zTree 的树形下拉选择器，适合大量树节点的场景。

```jsx
import { VtxZtreeSelect } from '@vtx/components';

<VtxZtreeSelect
  treeData={treeData}
  value={selectedValue}
  onChange={(value) => console.log(value)}
/>
```

---

## VtxSearchMapInput 地图搜索输入

集成地图选点功能的输入框。

```jsx
import { VtxSearchMapInput } from '@vtx/components';

<VtxSearchMapInput
  value={location}
  onChange={(coordinate) => setLocation(coordinate)}
/>
```

---

## VtxSignature 电子签名

```jsx
import { VtxSignature } from '@vtx/components';

<VtxSignature
  onChange={(dataUrl) => console.log(dataUrl)}
  width={400}
  height={200}
/>
```
