import config from '../config';

/** 与 @vtx/cs-map@1.0.156 TDT_DARK_IMAGERY_STYLE 一致 */
export const TDT_DARK_IMAGERY_STYLE = {
  alpha: 1.0,
  contrast: 1.0,
  brightness: 1.0,
  hue: 0,
  saturation: 1.0,
};

/** 禄丰 3D 地图默认中心 */
export const DEFAULT_CENTER = config.mapCenter || [102.084602, 25.159869];

export const DEFAULT_TK = config.tk || '1adbb6e47668cb33757cd799548bf1f4';

/** 禄丰市影像瓦片 meta 地址（CesiumLab imagetiler） */
export const REGION_TILE_META_URL =
  '/geoserver/www/lufeng/yxqp/meta.json';

/** 禄丰市影像贴图范围 [west, south, east, north]（与 meta.json 默认一致，接口失败时兜底） */
export const REGION_BOUNDS = [
  101.629028320312,
  24.85107421875,
  102.41455078125,
  25.5047607421875,
];

/** 区划贴图顺时针旋转角度（度），0 为不旋转 */
export const REGION_ROTATION = -2.5;

/** 禄丰瓦片阴影层透明度 */
export const REGION_SHADOW_ALPHA = 0.8;

/** 阴影贴图相对主图外扩比例 */
export const REGION_SHADOW_SCALE = 1.01;

/** 阴影贴图偏移 [经度, 纬度]，向南偏移以在底部露出 */
export const REGION_SHADOW_OFFSET = [0.002, -0.002];

/** 区划多层阴影（由内到外递进，每层独立颜色） */
export const REGION_SHADOW_LAYERS = [
  { scale: REGION_SHADOW_SCALE, offset: REGION_SHADOW_OFFSET, alpha: REGION_SHADOW_ALPHA, color: '#79b1fe' },
  { scale: 1.02, offset: [0.004, -0.004], alpha: 0.6, color: '#2c59e4' },
  { scale: 1.03, offset: [0.006, -0.006], alpha: 0.35, color: '#182b42' },
  { scale: 1.04, offset: [0.008, -0.008], alpha: 0.2, color: '#12265a' },
];

/** 背景地形图范围（可略大于区划） */
export const TERRAIN_BOUNDS = [101.25, 24.68, 102.75, 25.72];

/** mapBg 设计稿尺寸与宽高比 */
export const MAP_BG_NATIVE_SIZE = {
  width: 1920,
  height: 720,
};

export const MAP_BG_ASPECT = MAP_BG_NATIVE_SIZE.width / MAP_BG_NATIVE_SIZE.height;

export const CAMERA_3D = {
  pitch: -95,
  heading: 0,
  height: 115000,
  duration: 0,
  /** 视口适配边距，越小地图越大 */
  padding: 0.1,
  /** 视口中心相对范围中心的偏移 [经度, 纬度]；经度正值地图内容左移 */
  centerOffset: config.mapViewCenterOffset || [0, 0],
};

/** 入场飞入动画：从高空沿视线推进至禄丰区域（pitch 与 CAMERA_3D 一致，仅推进距离） */
export const INTRO_FLY = {
  // 飞入动画已关闭；恢复时改为 enabled: true
  enabled: false,
  height: 30500000,
  duration: 5,
  /** 地球在屏幕上的垂直偏移，负值往上挪（如 -0.08 ≈ 上移 8% 视口高度） */
  screenOffsetY: -0.45,
};

/** CSMap 默认底图样式（天地图暗色 + deepBlue 滤镜，禄丰业务视图隐藏注记） */
export const DEFAULT_BASE_MAP_STYLE = {
  imageryProvider: 'TdtImageryProvider',
  style: 'dark',
  darkFilter: 'deepBlue',
  hideLabel: true,
  ...TDT_DARK_IMAGERY_STYLE,
};

/** 入场地球视角底图（显示 deepBlue 滤镜 + 中文洲名注记） */
export const INTRO_BASE_MAP_STYLE = {
  imageryProvider: 'TdtImageryProvider',
  style: 'dark',
  darkFilter: 'deepBlue',
  labelDarkFilter: 'deepBlue',
  hideLabel: false,
  ...TDT_DARK_IMAGERY_STYLE,
};

/** 点击设施自动居中时的相机高度（米），越大视角越远；cs-map 默认 5000 */
export const CLICK_FIT_VIEW_HEIGHT = 28000;

/** 点击设施 flyTo 完成后，设施点在屏幕上的下移比例（0.12 ≈ 低于视口中心 12%） */
export const CLICK_FIT_VIEW_SCREEN_OFFSET = 0.02;

export const LAYER_KEY = 'LufengCSMapLayers';

export const RIPPLE_RADII = [
  { radius: 3200, alpha: 0.15 },
  { radius: 2000, alpha: 0.25 },
  { radius: 1000, alpha: 0.4 },
];

/** 3D 地图底部旋转环默认配置 */
export const ROTATING_RING = {
  enabled: true,
  rotationSpeed: -0.005,
  initialRotation: 30,
  radius: 55000,
  boundsScale: 0.85,
  color: [0.23, 0.67, 0.9, 0.35],
};

/** 相机高度超过该值（米）时隐藏片区标签 */
export const AREA_LABEL_HIDE_CAMERA_HEIGHT = 20000;
