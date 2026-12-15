# MapIcon 图标渲染器与配置

## 图标渲染器类

所有渲染器类都继承自 `Canvas` 基类，通过 `new ClassName(options).getImgUrl()` 生成 dataURL。

### CommonIcon — 浅色GIS默认图标

Canvas大小 58×66，大圆+小三角形底。

```js
import MapIcon from '@vtx/map-icon';
const url = new MapIcon.CommonIcon({canvasIcon: 'SZZ', color: '#119FFB'}).getImgUrl();
```

### CommonIcon2 — 深色仪表盘图标

Canvas大小 44×60，圆+光晕阴影+三角底。**推荐使用**。

```js
const url = new MapIcon.CommonIcon2({
    canvasIcon: 'JCD',
    color: '#119FFB',
    status: 'alarm',
    info: { text: '123', fontSize: 18 },
}).getImgUrl();
```

### CommonIcon3 — 浅色GIS风格2

Canvas大小 44×51，水滴形状。

```js
const url = new MapIcon.CommonIcon3({canvasIcon: 'SZZ', color: '#119FFB'}).getImgUrl();
```

### PointIcon — 海量点标记

Canvas大小 20×20（可配置），双同心圆。

```js
const url = new MapIcon.PointIcon({canvasIcon: 'SZZ', color: '#119FFB'}).getImgUrl();
```

### Icon — 纯图标（无底图形状）

Canvas大小由配置的 `size` 决定，只绘制图标本身，无背景。

```js
const url = new MapIcon.Icon({
    canvasIcon: 'SZZ',
    color: '#119FFB',
    gradientColor: {
        enabled: true,
        type: 'linear',
        direction: 'topToBottom',
        startColor: '#FFFFFF',
        endColor: '#119FFB',
    },
}).getImgUrl();
```

### CockpitIcon / CockpitIcon2 — 驾驶舱图标（已废弃）

```js
// 不推荐使用
const url = new MapIcon.CockpitIcon({canvasIcon: 'SZZ', color: '#ff6700'}).getImgUrl();
```

### Legend — React 图例组件

```jsx
import { MapIcon } from '@vtx/map-icon';
<MapIcon.Legend canvasIcon="SZZ" color="#119FFB" />
```

## 通用参数 API

| 参数 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| canvasIcon | 图标 key | string | - |
| color | 图标颜色 | string | - |
| status | 状态叠加 | `'alarm' \| 'checked' \| 'offlineOrUnchecked'` | - |
| text | 自定义文本（覆盖图标绘制） | string | - |
| fontSize | 文本字号 | number | 18 |
| info | 信息面板 | `{ text, fontSize }` | - |
| hideFooter | 隐藏底部/底图形状 | boolean | false |
| gradientColor | 渐变配置 | object | - |
| size | Canvas 尺寸 | number | 由图标配置决定 |

## iconEnum 枚举

```js
import { MapIcon } from '@vtx/map-icon';
const { iconEnum } = MapIcon;
```

| 枚举 | 说明 |
|------|------|
| `iconEnum.MapIconTypeEnum.Water` | 水模块 |
| `iconEnum.MapIconTypeEnum.Jcss` | 基础设施 |
| `iconEnum.MapIconTypeEnum.Personnel` | 人员 |
| `iconEnum.MapIconTypeEnum.Car` | 车辆 |
| `iconEnum.MapIconTypeEnum.Member` | 市政部件 |
| `iconEnum.MapIconThemeEnum.Default` | 默认主题 |
| `iconEnum.MapIconThemeEnum.ThemeTwo` | 主题2 |
| `iconEnum.StatusEnum.Alarm` | 报警 |
| `iconEnum.StatusEnum.Checked` | 已检 |
| `iconEnum.StatusEnum.OfflineOrUnchecked` | 离线/未检 |

## icon 图标配置对象

`MapIcon.icon` 包含全部图标配置，按 key 索引。图标分 5 大类：

### 水模块 (type: 'water')

常用图标 key：`SZZ`(水质站), `JCD`(检测点), `LLZ`(流量站), `YLZ`(压力站), `YWZ`(液位站), `BZ`(泵站), `GSC`(供水厂), `WSC`(污水厂), `WS_GW`(污水管网), `YS_GW`(雨水管网), `GS_GW`(供水管网), `PSH`(排水户), `GD_Five`(管点五通), `GD_Sewage`(污水点), `SB`(水泵), `SP`(视频), `TYSB`(通用设备), `PWK`(排危口), `PSK`(排水口), `DM`(断面), `SZ`(水闸), `HD`(河道), `SYD`(水源地), `FQ`(排气阀), `BF`(泵房), `CY`(除淤), `XC`(巡查), `CL`(处理), `ZZ`(装置) 等50+个

### 基础设施 (type: 'jcss')

常用图标 key：`MRSS`(默认设施), `SXT`(摄像头), `ROAD`(道路), `PLACE`(加水点), `PARK`(公园广场), `GC`(公厕), `DF`(处置厂), `CP`(收集点), `CAUSE`(执法案件), `TRASH`(垃圾桶), `WORK_ORDER`(工单), `TFD`(投放点), `ZCD`(暂存点), `KH`(考核), `VIDEO`, `POLYGON`, `LG_JCSS`, `DAOD` 等50+个

### 人员 (type: 'personnel')

常用图标 key：`PERSONNEL`(默认人员), `HW_PERSONNEL`(环卫人员), `YH_PERSONNEL`(养护人员), `ZF_PERSONNEL`(执法人员), `GLY_PERSONNEL`(管理员), `DDC_PERSONNEL`(督导车), `BJY_PERSONNEL`(保洁员), `ZYRY`(作业人员) 等17+个

### 车辆 (type: 'car')

常用图标 key：`CAR`(默认车辆), `HW_CAR`(环卫车辆), `SSC_CAR`(清扫车), `QXC_CAR`(清洗车), `JSC_CAR`(压缩车), `XSHC_CAR`(巡逻车), `XJC_CAR`(巡检车), `YH_CAR`(养护车), `WP_CAR`(喷雾车), `XF_CAR`(消防车), `ZF_CAR`(执法车), `SHIP`(船只) 等50+个。带 `_VIDEO` 后缀表示视频车辆。

### 市政部件 (type: 'member')

常用图标 key 以 `_MEMBER` 结尾：`SSJG_MEMBER`(上水井盖), `XSJG_MEMBER`(下水井盖), `TCC_MEMBER`(停车场), `DLS_MEMBER`(独立树), `GCZSP_MEMBER`(公厕指示牌), `RFGS_MEMBER`(人防工事) 等

## SVG 工具图标

用于地图工具栏，共 14 个 SVG 图标：

| 图标名 | 用途 |
|--------|------|
| `icon-ceju` | 测距 |
| `icon-dianxuan` | 圈选 |
| `icon-ditudayin` | 地图打印 |
| `icon-dituxiazai` | 地图下载 |
| `icon-duobianxingxuanze` | 多边形选择 |
| `icon-gongju` | 工具 |
| `icon-kuangxuan` | 框选 |
| `icon-mianji` | 测面 |
| `icon-morenshijiao` | 默认视角 |
| `icon-quanxuan` | 全选 |
| `icon-shuqian` | 书签 |
| `icon-tuceng` | 图层 |
| `icon-yingyan` | 鹰眼 |
