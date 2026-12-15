# Figma 快照导出说明

设计稿：[L-禄丰 · 供水调度-总览](https://www.figma.com/design/2bsdiTbsR9sPNMrIpqc7b2/L-%E7%A6%84%E4%B8%B0?node-id=198-17503&m=dev)

在 Figma Desktop 中选中对应节点后，使用 **Export** 导出为 `2x PNG`，保存到本目录 `assets/` 下，文件名与下表一致。

| 文件名 | Figma Node ID | 区域 |
|--------|---------------|------|
| `01-full-screen.png` | `198:17503` | 整屏 |
| `02-left-supply-panel.png` | `198:17872` | 左侧供水量面板 |
| `03-right-alarm-title.png` | `198:17721` | 报警记录标题 |
| `04-right-alarm-list.png` | `198:17798` | 报警列表 |
| `05-center-map.png` | `198:17507` | 地图主视觉 |
| `06-center-sub-tabs.png` | `198:17524` | 总览/生产/输配 |
| `07-layer-toggle.png` | `198:17642` | 图层选择 |
| `08-bottom-nav.png` | `198:17612` | 底栏导航 |
| `09-map-markers.png` | `198:21685` | 地图标注层 |
| `10-map-tools.png` | `230:28006` | 2D/工具按钮 |

也可在 Cursor 中通过 Figma Desktop MCP 的 `get_screenshot` 工具按 nodeId 抓取预览图。
