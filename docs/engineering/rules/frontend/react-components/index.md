# @vtx/components v3.1.190 -- 基础组件库

基于 Ant Design 4.23.0 二次封装的 React 组件库，适用于企业级 PC 端应用开发。

## 安装

```bash
npm install @vtx/components@3.1.190
```

## 引入

```js
// 统一引入
import { VtxDatagrid, VtxFormLayout, VtxPageLayout } from '@vtx/components';
```

## 按需加载

配合 babel-plugin-import：

```json
{
    "extraBabelPlugins": [
        ["import", { "libraryName": "@vtx/components", "style": "css" }, "vtx-components"]
    ]
}
```

## 分类概览

| 分类 | 组件 | 文档 |
|------|------|------|
| 布局 | VtxPageLayout, VtxFormLayout, VtxSearch, VtxScrollableRow, VtxSplitPane | layout.md |
| 数据录入 | VtxInput, VtxSelect, VtxDatePicker, VtxUpload 等 16个 | data-entry.md |
| 数据显示 | VtxDatagrid, VtxTree, VtxImage 等 8个 | data-display.md |
| 反馈 | VtxModal | feedback.md |
