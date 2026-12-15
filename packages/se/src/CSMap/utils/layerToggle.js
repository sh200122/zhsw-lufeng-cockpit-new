export const DEFAULT_LAYER_TOGGLE_ITEMS = [
  { key: 'plant', label: '供水厂', iconType: 'plant' },
  { key: 'pump', label: '供水泵站', iconType: 'pump' },
  { key: 'rawPumpStation', label: '原水泵站', iconType: 'pumpBlue' },
  { key: 'pipe', label: '供水管网', iconType: 'pipe' },
  { key: 'pressure', label: '压力监测点', iconType: 'pressure' },
  { key: 'flowStation', label: '流量监测点', iconType: 'flowStation' },
  { key: 'waterQuality', label: '水质监测点', iconType: 'waterQuality' },
  { key: 'mainControl', label: '压力主控点', iconType: 'pressure' },
  { key: 'areaLevel1', label: '一级片区', iconType: 'pipe', iconColor: '#9479FF' },
  { key: 'areaLevel2', label: '二级片区', iconType: 'pipe', iconColor: '#5DC188' },
  { key: 'areaLevel3', label: '三级片区', iconType: 'pipe', iconColor: '#CD9140' },
  { key: 'waterPlant', label: '水厂监测点', iconType: 'plant' },
  { key: 'pipeline', label: '管线监测点', iconType: 'pipe', iconColor: '#42D9FF' },
  { key: 'network', label: '管网监测点', iconType: 'network' },
  { key: 'pumpStation', label: '供水泵站监测点', iconType: 'pump' },
  { key: 'originalWaterPumpStation', label: '原水泵站监测点', iconType: 'pumpBlue' },
];

/** 可通过 CSMap activeLayers 控制的业务图层 key */
export const BUSINESS_LAYER_KEYS = [
  'plant',
  'pump',
  'rawPumpStation',
  'pipe',
  'pressure',
  'flowStation',
  'waterQuality',
  'mainControl',
  'areaLevel1',
  'areaLevel2',
  'areaLevel3',
  'waterPlant',
  'pipeline',
  'network',
  'pumpStation',
  'originalWaterPumpStation',
];

const DEFAULT_INACTIVE_AREA_LEVELS = ['areaLevel2', 'areaLevel3'];

export const DEFAULT_LAYER_TOGGLE_ACTIVE = BUSINESS_LAYER_KEYS.filter(
  (key) => !DEFAULT_INACTIVE_AREA_LEVELS.includes(key),
);

/** 兼容旧 key：area -> areaLevel1 */
export const AREA_LAYER_KEY_ALIASES = {
  area: 'areaLevel1',
};

export const AREA_LAYER_TOGGLE_KEYS = {
  1: 'areaLevel1',
  2: 'areaLevel2',
  3: 'areaLevel3',
};

export function getAreaLayerToggleKey(level) {
  return AREA_LAYER_TOGGLE_KEYS[level] ?? null;
}

export function normalizeLayerToggleKey(key) {
  return AREA_LAYER_KEY_ALIASES[key] ?? key;
}

function normalizeLayerKeyList(keys) {
  if (!Array.isArray(keys)) {
    return keys;
  }
  return keys.map(normalizeLayerToggleKey);
}

/** 图层选择面板默认定位（地图容器内绝对定位） */
export const DEFAULT_LAYER_TOGGLE_STYLE = {
  left: 12,
  bottom: 12,
  zIndex: 3,
};

/**
 * 归一化 activeLayers 为当前选中的图层 key
 * - string[]：选中的 key 列表
 * - Record：value !== false 的 key
 */
export function normalizeActiveLayers(value) {
  if (value == null) {
    return null;
  }

  if (Array.isArray(value)) {
    return normalizeLayerKeyList(value).filter((key) => BUSINESS_LAYER_KEYS.includes(key));
  }

  if (typeof value === 'object') {
    const normalized = Object.fromEntries(
      Object.entries(value).map(([key, active]) => [normalizeLayerToggleKey(key), active]),
    );
    return BUSINESS_LAYER_KEYS.filter((key) => normalized[key] !== false);
  }

  return null;
}

/** activeLayers 中允许出现在图层选择面板的 key；未传则四类全开 */
export function resolveConfiguredLayerKeys(activeLayers) {
  if (activeLayers == null) {
    return BUSINESS_LAYER_KEYS;
  }

  if (Array.isArray(activeLayers)) {
    return normalizeLayerKeyList(activeLayers).filter((key) => BUSINESS_LAYER_KEYS.includes(key));
  }

  if (typeof activeLayers === 'object') {
    const normalized = Object.fromEntries(
      Object.entries(activeLayers).map(([key, active]) => [normalizeLayerToggleKey(key), active]),
    );
    return BUSINESS_LAYER_KEYS.filter((key) =>
      Object.prototype.hasOwnProperty.call(normalized, key),
    );
  }

  return BUSINESS_LAYER_KEYS;
}

export function filterLayerToggleItems(items, configuredKeys) {
  if (!configuredKeys?.length) {
    return [];
  }
  const keySet = new Set(configuredKeys);
  return items.filter((item) => keySet.has(item.key));
}

export function resolveActiveLayers(activeLayersProp, layerToggleKeys, defaultActive, configuredKeys) {
  if (activeLayersProp != null && !Array.isArray(activeLayersProp)) {
    return normalizeActiveLayers(activeLayersProp);
  }

  if (Array.isArray(activeLayersProp)) {
    const fromProp = normalizeLayerKeyList(activeLayersProp).filter((key) =>
      configuredKeys.includes(key),
    );
    if (layerToggleKeys != null) {
      const fromState = layerToggleKeys.filter((key) => configuredKeys.includes(key));
      const hasStaleKeys = layerToggleKeys.some((key) => !configuredKeys.includes(key));
      if (hasStaleKeys) {
        return fromProp;
      }
      return fromState;
    }
    return fromProp;
  }

  return defaultActive.filter((key) => configuredKeys.includes(key));
}

function normalizeIds(ids) {
  if (!ids) {
    return [];
  }
  return (Array.isArray(ids) ? ids : [ids]).map((id) => String(id).toLowerCase());
}

function getLayerIdentity(layer) {
  return String(layer.id || layer.code || layer.name || '').toLowerCase();
}

function matchLayerByMap(layer, key, map) {
  const ids = normalizeIds(map?.[key]);
  if (!ids.length) {
    return false;
  }
  const identity = getLayerIdentity(layer);
  return ids.some((id) => identity.includes(id) || id.includes(identity));
}

function inferLayerToggleKey(layer) {
  const identity = getLayerIdentity(layer);
  const type = layer.type;

  if (layer.toggleKey) {
    return layer.toggleKey;
  }

  if (type === 'WaterSupplyLineLayer') {
    return 'pipe';
  }

  if (type === 'MonitorPointLayer') {
    return 'pressure';
  }

  if (type === 'WaterSupplyPointLayer' && /pressure|压力|yl/i.test(identity)) {
    return 'pressure';
  }

  if (type === 'DeviceLayer') {
    if (/waterplant|水厂监测|scjcd/i.test(identity)) {
      return 'waterPlant';
    }
    if (/original.*pump.*monitor|原水泵站监测|ysbzjcd|raw_water_pump_station/i.test(identity)) {
      return 'originalWaterPumpStation';
    }
    if (/pumpstation|供水泵站监测|gsbzjcd|gs_pump/i.test(identity)) {
      return 'pumpStation';
    }
    if (/pipeline|管线监测|gxjcd|water_supply_line|raw_water_line/i.test(identity)) {
      return 'pipeline';
    }
    if (/network|管网监测|gwjcd|water_supply_point|raw_water_point/i.test(identity)) {
      return 'network';
    }
    if (/flow_station|流量监测|llj/i.test(identity)) {
      return 'flowStation';
    }
    if (/water_quality|水质监测|szz/i.test(identity)) {
      return 'waterQuality';
    }
    if (/pressure|压力|yl/i.test(identity)) {
      return 'pressure';
    }
  }

  if (type === 'PumpStationLayer' || type === 'FacilityLayer') {
    if (/yuansbz|原水泵站(?!监测)|raw_water_pump|raw_pump_station/i.test(identity)) {
      return 'rawPumpStation';
    }
    if (type === 'PumpStationLayer') {
      return 'pump';
    }
    if (/pump|泵站|bz/i.test(identity)) {
      return 'pump';
    }
    if (/ylzkd|压力主控|主控点/i.test(identity)) {
      return 'mainControl';
    }
    if (/plant|水厂|sc|gs/i.test(identity)) {
      return 'plant';
    }
  }

  return null;
}

function resolveLayerToggleKey(layer, map) {
  for (const key of DEFAULT_LAYER_TOGGLE_ITEMS.map((item) => item.key)) {
    if (matchLayerByMap(layer, key, map)) {
      return key;
    }
  }
  return inferLayerToggleKey(layer);
}

function mergeLayerToggleItems(items) {
  if (!items?.length) {
    return DEFAULT_LAYER_TOGGLE_ITEMS;
  }

  const defaultMap = new Map(DEFAULT_LAYER_TOGGLE_ITEMS.map((item) => [item.key, item]));
  const merged = items.map((item) => ({
    ...defaultMap.get(item.key),
    ...item,
  }));
  const keySet = new Set(items.map((item) => item.key));
  const missing = DEFAULT_LAYER_TOGGLE_ITEMS.filter((item) => !keySet.has(item.key));
  return missing.length ? [...merged, ...missing] : merged;
}

export function resolveLayerToggleConfig(toolsConfig = {}, layerToggleProp) {
  const config = {
    ...(toolsConfig?.layerToggle || {}),
    ...(layerToggleProp || {}),
  };

  return {
    show: config.show !== false,
    items: mergeLayerToggleItems(config.items),
    defaultActive: config.defaultActive ?? config.value ?? DEFAULT_LAYER_TOGGLE_ACTIVE,
    map: config.map,
    style: config.style,
    className: config.className,
  };
}

/** showLabels 为 false 时关闭配置图层自带的 FeatureLayer 文字标注 */
export function applyLayerLabelVisibility(layers, showLabels = true) {
  if (showLabels || !Array.isArray(layers) || !layers.length) {
    return layers;
  }

  function walk(items) {
    return items.map((item) => {
      if (item.children?.length) {
        return {
          ...item,
          label: false,
          showLabel: false,
          children: walk(item.children),
        };
      }

      return {
        ...item,
        label: false,
        showLabel: false,
      };
    });
  }

  return walk(layers);
}

export function applyLayerToggleVisibility(layers, activeKeys, options = {}) {
  if (!Array.isArray(layers) || !layers.length) {
    return layers;
  }

  const activeSet = new Set(activeKeys || []);
  const map = options.map;

  function walk(items) {
    return items.map((item) => {
      if (item.children?.length) {
        return {
          ...item,
          children: walk(item.children),
        };
      }

      const toggleKey = resolveLayerToggleKey(item, map);
      if (!toggleKey) {
        return {
          ...item,
          show: false,
        };
      }

      const configuredSet = options.configuredKeys ? new Set(options.configuredKeys) : null;
      if (configuredSet && !configuredSet.has(toggleKey)) {
        return {
          ...item,
          show: false,
        };
      }

      return {
        ...item,
        show: activeSet.has(toggleKey),
      };
    });
  }

  return walk(layers);
}

/** 一级/二/三级片区 overlay 显隐（一级保留未配置 toggle 时的默认展示） */
export function resolveAreaLayerVisible(level, options = {}) {
  const toggleKey = getAreaLayerToggleKey(level);
  const {
    show = true,
    shouldApplyLayerToggle,
    configuredLayerKeys,
    resolvedActiveLayers,
  } = options;

  if (!show) {
    return false;
  }

  const subAreaActive =
    resolvedActiveLayers?.includes('areaLevel2') ||
    resolvedActiveLayers?.includes('areaLevel3');

  if (!shouldApplyLayerToggle) {
    return level === 1 && !subAreaActive;
  }

  if (level === 1) {
    if (subAreaActive) {
      return false;
    }
    if (!configuredLayerKeys.includes('areaLevel1')) {
      return true;
    }
    return resolvedActiveLayers?.includes('areaLevel1');
  }

  if (!toggleKey || !configuredLayerKeys.includes(toggleKey)) {
    return false;
  }

  return resolvedActiveLayers?.includes(toggleKey);
}
