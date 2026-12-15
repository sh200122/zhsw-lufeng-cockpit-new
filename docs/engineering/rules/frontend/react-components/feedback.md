# 反馈组件

## VtxModal 对话框

基于 antd Modal 扩展：默认宽度700px、默认点击蒙层不关闭、支持最大化和拖动、默认 destroyOnClose=true。

```jsx
import { VtxModal } from '@vtx/components';

<VtxModal
  visible={visible}
  title="编辑信息"
  maximize
  moveable
  defaultIsFull={false}
  onCancel={() => setVisible(false)}
  onOk={() => { handleSave(); setVisible(false); }}
  onModalResize={(isMaximized) => console.log(isMaximized)}
>
  <VtxFormLayout config={formConfig} />
</VtxModal>
```

### API: VtxModal

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| maximize | 显示全屏按钮 | boolean | false |
| onModalResize | 全屏切换回调 | function(option) | - |
| moveable | 可拖动 | boolean | false |
| defaultIsFull | 默认全屏 | boolean | false |

预设宽度：
```js
VtxModal.size = {
    xsmall: 392,  // 1-3项
    small: 500,   // 4-6项
    middle: 744,  // 7-14项
    large: 1096,  // 14项以上
};

<VtxModal width={VtxModal.size.xsmall}>...</VtxModal>
```

### 与 antd Modal 的差异

- 默认宽度变为 700px
- 默认 `destroyOnClose` 为 true
- 默认点击蒙层不关闭（`maskClosable` 默认为 false）
- 非全屏时限制最大高度为 `window.innerHeight * 0.7`
