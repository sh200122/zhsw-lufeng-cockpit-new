# 供水调度 · 总览屏拆分文档

> **设计稿**：[Figma · 供水调度-总览](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2/L-%E7%A6%84%E4%B8%B0?node-id=198-17503&m=dev)  
> **节点 ID**：`198:17503`  
> **基准分辨率**：1920 × 720（与 `apps/cockpit/src/constants/screen.js` 一致）  
> **参考实现**：`apps/cockpit/src/pages/DataAssetCockpit`（左中右三栏 + `Wrap` 侧栏装饰）

---

## 1. 整屏快照

### 1.1 布局分区快照（开发用）

![布局分区](./assets/layout-zones.svg)

| 分区 | 坐标 (x, y) | 尺寸 (w × h) | 层级 |
|------|-------------|--------------|------|
| A 顶栏 | 0, 0 | 1920 × 90 | z-index 100 |
| B 左侧面板 | 36, 80 | 458 × 333 | z-index 2 |
| C 右侧面板 | 1484, 80 | 400 × 507 | z-index 2 |
| D 中央地图 | 515, 92 | 890 × 614 | z-index 1 |
| E 图层选择 | 36, 476 | 189 × 228 | z-index 3 |
| F 地图工具 | 510, 80 | 44 × 144 | z-index 3 |
| G 底栏导航 | 610, 650 | 701 × 42 | z-index 100 |
| 左右装饰条 | 0/1900, 60 | 20 × 600 | z-index 2 |

### 1.2 设计稿整屏快照

> 从 Figma 导出 `01-full-screen.png` 后置于 `assets/`，或见 [export-figma-snapshots.md](./export-figma-snapshots.md)。

![整屏设计稿](./assets/01-full-screen.png)

*若图片未显示，请在 Figma 中导出节点 `198:17503` 至 `assets/01-full-screen.png`。*

---

## 2. 信息架构

```mermaid
flowchart TB
  subgraph App["apps/cockpit"]
    Layout["layouts/layouts.js<br/>scale 1920×720"]
    CockpitLayout["pages/cockpit<br/>Header + Menu + BottomNav"]
    Page["pages/WaterSupplyDispatch<br/>供水调度-总览"]
  end

  subgraph SE["@vtx/se"]
    SupplyOverview["SupplyOverviewPanel<br/>左侧供水量"]
    AlarmRecord["AlarmRecordPanel<br/>右侧报警记录"]
  end

  subgraph CO["@vtx/co"]
    Header["Header"]
    Wrap["Wrap"]
    Container["Container"]
    GeneralStatistics["GeneralStatistics"]
    LineChart["LineChart（lib，待正式 export）"]
    LayerToggle["LayerToggle（新建）"]
    MapMarker["MapFacilityMarker（新建）"]
  end

  subgraph UI["@vtx/ui"]
    Menu["Menu"]
    BottomNavButton["BottomNavButton"]
    Text["Text"]
    Image["Image"]
    Icon["Icon"]
    Tabs["Tabs（或 Segmented，待确认）"]
  end

  Layout --> CockpitLayout
  CockpitLayout --> Page
  Page --> SupplyOverview
  Page --> AlarmRecord
  CockpitLayout --> Header
  CockpitLayout --> Menu
  CockpitLayout --> BottomNavButton
  Page --> Wrap
  SupplyOverview --> Container
  SupplyOverview --> GeneralStatistics
  SupplyOverview --> LineChart
  AlarmRecord --> Container
  Page --> LayerToggle
  Page --> MapMarker
```

---

## 3. 区域拆分与组件映射

### A · 顶栏（已有，App 层）

| 元素 | Figma | 实现 | 包 |
|------|-------|------|-----|
| 标题/天气/时间 | `198:17681` instance `top` | `Header` | `@vtx/co` |
| 系统切换下拉 | `276:51014` | `Menu` | `@vtx/ui` |
| 底栏装饰条 | `198:18007` | `footerBg` 背景图 | `cockpit/index.less` |

**落点**：`apps/cockpit/src/pages/cockpit/index.js`（与数据总览屏共用，无需重复实现）。

**快照**：[顶栏节点](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17681&m=dev)

---

### B · 左侧供水量面板（SE 新建）

![左侧面板](./assets/02-left-supply-panel.png)

| 子模块 | 内容 | 尺寸/位置 | 推荐组件 | 包 |
|--------|------|-----------|----------|-----|
| 面板外框 | 科技风边框、角标、侧线 | 458×333 @ (36,80) | 参考 `WaterSupplyBusinessLayout` 的 frame 资产拼装，或抽 `TechPanel` 到 CO | SE 组合 / CO |
| 时段切换 | 当日 / 当月 | 88×28 @ 面板内顶部居中 | 小型 Segmented（UI 新建或 CO） | `@vtx/ui` |
| 中央图示 | 水厂 3D 图标 + 底座光晕 | ~130×97 | `Image` + 切图 `bz02`、`circle` | `@vtx/ui` |
| 累计供水量 | 标签 + 数值 + 单位 | 左 80×51 | `GeneralStatistics` 或 `Factor` | `@vtx/co` |
| 设计能力 | 标签 + 数值 + 单位 | 右 71×51 | 同上 | `@vtx/co` |
| 分区标题 | 「近30天供水量趋势」 | 426×31 | `Text` + 分隔线样式 | `@vtx/ui` |
| 趋势图 | 折线 + 面积 + 阈值虚线 | 426×127 | `LineChart`（`packages/co/lib/lineChart`，支持 `thresholdLines`） | `@vtx/co` |
| 图例 | 供水量 / 阈值 | 108×12 | 图表 `legend` prop | `@vtx/co` |

**建议 SE 组件**：`SupplyOverviewPanel`（`packages/se/src/SupplyOverviewPanel/`）

```text
SupplyOverviewPanel
├── props: { period, onPeriodChange, metrics, chartData, threshold }
├── 复用: Container 或 WaterSupplyBusinessLayout 同款 panel 装饰
├── 指标: GeneralStatistics × 2
└── 图表: LineChart（yAxisName: 吨, legend: 供水量/阈值）
```

**数据接口**（示例）：

- `GET .../supply/overview?period=day|month` → `{ cumulative, capacity, trend[] }`

**快照节点**：`198:17872`

---

### C · 右侧报警记录（SE 新建）

![报警标题](./assets/03-right-alarm-title.png)

![报警列表](./assets/04-right-alarm-list.png)

| 子模块 | 内容 | 推荐组件 | 包 |
|--------|------|----------|-----|
| 区块标题 | 「报警记录」 | `Container`（`headerBg` 400×36） | `@vtx/co` |
| 状态 Tab | 待处理 / 已派单 / 已解除 | 自定义 Tab 条（Figma `198:17868`） | CO `AlarmStatusTabs`（新建） |
| 列表项 | 类型角标 + 监测点 + 时间描述 | `AlarmRecordItem`（新建） | CO |
| 操作按钮 | 派单 / 解除（首条展开态） | `Text` 按钮或 UI Button 变体 | `@vtx/ui` |
| 状态水印 | 已派单 / 已解除（列表左侧） | 绝对定位 `Image` 印章 | SE 页面层 |

**报警卡片结构**（单条 390×70）：

```text
AlarmRecordItem
├── badge: 水质报警 | 流量报警（红/橙/蓝主题）
├── monitorPoint: 所属监测点
├── message: 时间 + 描述
└── actions?: [{ label: 派单 }, { label: 解除 }]
```

**建议 SE 组件**：`AlarmRecordPanel`（`packages/se/src/AlarmRecordPanel/`）

```text
AlarmRecordPanel
├── props: { status, onStatusChange, list, onDispatch, onResolve }
├── 标题: Container title="报警记录"
├── Tab: AlarmStatusTabs
└── 列表: AlarmRecordItem[]（可滚动，高度 ~414）
```

**数据接口**（示例）：

- `GET .../alarms?status=pending|dispatched|resolved`

**快照节点**：标题 `198:17721`，列表 `198:17798`，Tab `198:17868`

---

### D · 中央地图区（App 页面主导）

![地图区](./assets/05-center-map.png)

| 子模块 | Figma Node | 实现建议 | 包 |
|--------|------------|----------|-----|
| 地形底图 | `198:17507` | 地图 SDK（Cesium / 项目既有 GIS）+ 禄丰市栅格/矢量 | App |
| 管网线 | `198:17682` Vector | 地图图层 `pipe-network` | App / 地图服务 |
| 水厂标注 | `198:17546` 等 | `MapFacilityMarker` type=`plant` | CO |
| 加压站 | `198:17683`, `198:17702` | `MapFacilityMarker` type=`pump` | CO |
| 压力监测点 | `198:17608` | `MapFacilityMarker` type=`pressure` | CO |
| 疑似爆管点 | `198:17586` | `MapFacilityMarker` type=`burst` variant=`warning` | CO |
| 雷达脉冲 | `198:17512` 等椭圆 | CSS 动画或地图 overlay | App |
| 子 Tab | `198:17524` | `CloueTitle` × 3 或 UI Tab | `@vtx/co` / `@vtx/ui` |

**建议 App 组件**：`apps/cockpit/src/pages/WaterSupplyDispatch/MapScene/`

**快照**：地图 `198:17507`，标注层 `198:21685`，子 Tab `06-center-sub-tabs.png`（`198:17524`）

---

### E · 图层选择（CO 新建）

![图层选择](./assets/07-layer-toggle.png)

| 图层项 | 图标色 | 默认态 |
|--------|--------|--------|
| 供水厂 | 蓝 | 选中 |
| 供水泵站 | 青 | 选中 |
| 供水管网 | 绿线 | 未选中 |
| 压力监测点 | 粉 | 未选中 |

**建议 CO 组件**：`LayerToggle` / `LayerToggleItem`

```text
LayerToggle
├── props: { items: [{ key, label, icon, active }], onChange }
└── 样式: 切角矩形按钮 + checkbox 图标区
```

**快照节点**：`198:17642`

---

### F · 地图工具栏（CO 或 App）

![地图工具](./assets/10-map-tools.png)

| 按钮 | 说明 |
|------|------|
| 2D | 二维视图切换 |
| 工具 2 | 业务工具（切图 icon） |
| 工具 3 | 图层/量测等 |

**建议**：`MapToolButton`（44×44 圆形底），置于 `MapScene` 内绝对定位 (510, 80)。

**快照节点**：`230:28006`

---

### G · 底栏导航（已有，App 层）

![底栏](./assets/08-bottom-nav.png)

| 菜单项 | 路由 key（建议） | 当前屏 |
|--------|------------------|--------|
| 数据总览 | `dataAssetCockpit` | |
| **供水调度** | `waterSupplyDispatch` | **激活（橙色）** |
| 精准营销 | TBD | |
| 高效经营 | TBD | |
| 服务提质 | TBD | |

**实现**：`BottomNavButton` + 导航配置 API / `FALLBACK_MENU_LIST` 扩展。

**快照节点**：`198:17612`

---

## 4. 页面骨架（App）

**路由**（`apps/cockpit/config/routes.js` 新增）：

```javascript
{
  path: 'waterSupplyDispatch',
  component: '@/pages/WaterSupplyDispatch',
  title: '供水调度',
}
```

**页面结构**（对齐 `DataAssetCockpit`）：

```text
WaterSupplyDispatch/
├── index.js
├── index.less
├── MapScene/
│   ├── index.js          # 地图 + 标注 + 子 Tab + 工具栏
│   └── index.less
└── assets/               # 页面级底图、装饰（若有）
```

```javascript
// index.js 结构示意
export default function WaterSupplyDispatch() {
  return (
    <div className="water-supply-dispatch">
      <div className="water-supply-dispatch-center">
        <MapScene />
      </div>
      <Wrap className="water-supply-dispatch-left" placement="left">
        <SupplyOverviewPanel />
      </Wrap>
      <Wrap className="water-supply-dispatch-right" placement="right">
        <AlarmRecordPanel />
      </Wrap>
      <LayerToggle className="water-supply-dispatch-layers" />
    </div>
  );
}
```

**布局定位参考**（`index.less`）：

| 区域 | left | top | 说明 |
|------|------|-----|------|
| left | 0 | 60px | `Wrap` 左 |
| center | 515px | 92px | 地图区 |
| right | 0 (right:0) | 60px | `Wrap` 右 |
| layers | 36px | 476px | 图层面板 |

---

## 5. 新建 vs 复用清单

### 5.1 直接复用

| 组件 | 路径 | 用途 |
|------|------|------|
| `Header` | `packages/co/src/Header` | 顶栏 |
| `Wrap` | `packages/co/src/Wrap` | 左右装饰条 |
| `Container` | `packages/co/src/Container` | 「报警记录」标题 |
| `GeneralStatistics` | `packages/co/src/GeneralStatistics` | 供水量 KPI |
| `CloueTitle` | `packages/co/src/CloueTitle` | 地图子 Tab 候选 |
| `Menu` | `packages/ui/src/Menu` | 系统切换 |
| `BottomNavButton` | `packages/ui/src/BottomNavButton` | 底栏 |
| `Text` / `Image` / `Icon` | `packages/ui` | 基础展示 |
| `LineChart` | `packages/co/lib/lineChart` | 趋势图（**建议提升到 `co/src` 并 export**） |

### 5.2 建议新建（CO）

| 组件 | 优先级 | 状态 | 路径 |
|------|--------|------|------|
| `LayerToggle` | P0 | ✅ 已实现 | `packages/co/src/LayerToggle` |
| `AlarmRecordItem` | P0 | ✅ 已实现 | `packages/co/src/AlarmRecordItem` |
| `AlarmStatusTabs` | P1 | ✅ 已实现 | `packages/co/src/AlarmStatusTabs` |
| `MapFacilityMarker` | P0 | ✅ 已实现 | `packages/co/src/MapFacilityMarker` |
| `MapToolButton` | P2 | ✅ 已实现 | `packages/co/src/MapToolButton` |
| `PeriodToggle` | P2 | ✅ 已实现 | `packages/co/src/PeriodToggle` |
| `LineChart` | P0 | ✅ 已 export | `packages/co/src/LineChart` |
| `TechPanel` | P2 | 待抽取 | 可参考 `WaterSupplyBusinessLayout` 边框 |

### 5.3 建议新建（SE）

| 组件 | 优先级 | 说明 |
|------|--------|------|
| `SupplyOverviewPanel` | P0 | 左侧供水量业务块 |
| `AlarmRecordPanel` | P0 | 右侧报警业务块 |

### 5.4 App 层

| 模块 | 说明 |
|------|------|
| `WaterSupplyDispatch` 页面 | 布局编排、数据请求聚合 |
| `MapScene` | 地图实例、图层联动、标注渲染 |
| 路由 + 底栏菜单项 | 注册「供水调度」 |

---

## 6. 实施顺序

| 阶段 | 任务 | 产出 |
|------|------|------|
| **P0** | 页面骨架 + 路由 + 静态布局 | 可切换至供水调度屏 |
| **P0** | `SupplyOverviewPanel` + mock 数据 | 左侧还原 |
| **P0** | `AlarmRecordPanel` + mock 数据 | 右侧还原 |
| **P1** | `LayerToggle` + 地图图层联动 | 图层选择可用 |
| **P1** | `MapScene` 底图 + `MapFacilityMarker` | 中央地图标注 |
| **P2** | 子 Tab（总览/生产/输配）路由或状态 | 子屏切换 |
| **P2** | 接口联调 | 真实数据 |
| **P3** | `LineChart` 正式 export + dumi 文档 | CO 规范对齐 |

---

## 7. 与数据总览屏差异

| 维度 | 数据总览屏 | 供水调度-总览 |
|------|------------|---------------|
| 左侧 | `WaterSupplyBusinessLayout`（业态布局） | `SupplyOverviewPanel`（供水量+趋势） |
| 右侧 | `RawWater` + `SupplyWater` + `UseWater` | `AlarmRecordPanel` |
| 中央 | `MainVisual`（AI/主题库） | `MapScene`（GIS 地图） |
| 额外 | 无 | 图层选择、地图工具、子 Tab |
| 底栏激活项 | 数据总览 | 供水调度 |

---

## 8. 设计资产清单

从 Figma 导出并放入对应包 `assets/`：

| 资产 | 目标路径 | Node |
|------|----------|------|
| 左侧面板背景/角标 | `se/SupplyOverviewPanel/assets/` | `198:17873` 组 |
| 水厂 3D 图 | 同上 | `198:17918` |
| 报警卡片背景 | `co/AlarmRecordItem/assets/` | `198:17800` |
| 地图标注图标 | `co/MapFacilityMarker/assets/` | `198:17553` 等 |
| 图层项图标 | `co/LayerToggle/assets/` | `198:17655` 等 |
| 页面背景 | `apps/.../WaterSupplyDispatch/assets/` | `198:17505` |

---

## 9. 快照索引

完整导出步骤见 [export-figma-snapshots.md](./export-figma-snapshots.md)。

| 快照 | 文件 | Figma |
|------|------|-------|
| 布局分区 | [layout-zones.svg](./assets/layout-zones.svg) | 开发标注 |
| 整屏 | `01-full-screen.png` | [198:17503](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17503&m=dev) |
| 左侧供水量 | `02-left-supply-panel.png` | [198:17872](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17872&m=dev) |
| 报警标题 | `03-right-alarm-title.png` | [198:17721](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17721&m=dev) |
| 报警列表 | `04-right-alarm-list.png` | [198:17798](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17798&m=dev) |
| 地图 | `05-center-map.png` | [198:17507](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17507&m=dev) |
| 子 Tab | `06-center-sub-tabs.png` | [198:17524](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17524&m=dev) |
| 图层选择 | `07-layer-toggle.png` | [198:17642](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17642&m=dev) |
| 底栏 | `08-bottom-nav.png` | [198:17612](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-17612&m=dev) |
| 地图标注 | `09-map-markers.png` | [198:21685](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=198-21685&m=dev) |
| 地图工具 | `10-map-tools.png` | [230:28006](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2?node-id=230-28006&m=dev) |

---

## 10. 备注

- **屏幕基准**：已在 `DESIGN_WIDTH=1920`、`DESIGN_HEIGHT=720` 定义，页面使用 `transform: scale()` 适配，子组件尺寸按设计稿 1:1 标注。
- **LineChart**：存在于 `packages/co/lib/lineChart`，尚未从 `@vtx/co` 主入口导出；本屏实施时建议一并补齐 `src` + `index.js` export。
- **底栏文案**：Figma 元数据中 `198:17612` 组内仍有旧文案节点（环卫类），以视觉稿为准：**数据总览 / 供水调度 / 精准营销 / 高效经营 / 服务提质**。
- **Code Connect**：当前 Figma 组件未映射代码库；可按 MCP 提示后续建立映射以提升还原效率。
