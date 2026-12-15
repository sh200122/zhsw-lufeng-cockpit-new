---
order: 2
nav:
  title: 组件
  path: /components
  order: 1
group:
  title: 指标
  path: /factor
  order: 1
---

# ConfigurationFactor 配置指标

带边框数值框的配置指标展示，参照 Figma 节点 `214:24867` 实现。

## 基本用法

<code src="../demo/configurationFactor.jsx"></code>

## API

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 指标名称 | ReactNode | - |
| value | 指标数值 | ReactNode | - |
| unit | 单位 | ReactNode | - |
| className | 自定义 className | string | - |
| style | 自定义样式 | CSSProperties | - |
