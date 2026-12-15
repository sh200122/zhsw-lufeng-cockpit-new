---
order: 14
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 精准营销
  path: /precision-marketing
  order: 9
---

# UserWaterBehaviorModal 用户画像弹窗

精准营销用户画像全屏弹窗。通过 Portal 挂载到 `.cockpit-screen-canvas`（不存在时回退到 `document.body`），组合展示用户基础信息、客诉指数、用水特征、行为画像与履约行为等模块。

| 区域 | 组件 |
| --- | --- |
| 顶部左侧 | `UserProfileBasicInfor` |
| 顶部右侧 | `UserProfileComplaintIndex` |
| 底部左侧 | `UserWaterFeature` |
| 底部中间 | `UserBehaviorProfilePanel` |
| 底部右侧 | `UserPerformanceBehavior` |

## 基本用法

<code src="./demo.jsx"></code>

## API

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否显示弹窗 | `boolean` | `false` |
| userId | 营销侧 `user_id`，下发给底部用水特征、履约行为模块 | `string` | - |
| waterUserCode | 户号，供基础信息、客诉画像和上下文解析使用 | `string` | - |
| onClose | 点击遮罩或关闭按钮回调 | `() => void` | - |
| className | 自定义 overlay 类名 | `string` | `''` |
