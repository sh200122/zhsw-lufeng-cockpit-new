/**
 * 水量专题设施地图点位接口响应归一化
 * POST /cloud/zhsw-jcyj/api/waterVolume/facilityMapDot
 */
import {
  DEVICE_VALUES_ALARM_STATUS,
  isDeviceOnline,
  resolveDeviceValuesAlarm,
  resolveDeviceValuesIconColor,
  resolveDeviceValuesMapStatus,
} from './deviceValues';

export const FACILITY_MAP_DOT_API = '/cloud/zhsw-jcyj/api/waterVolume/facilityMapDot';

export const FACILITY_MAP_DOT_ALL_SUBTYPES = [
  'water_supply_plant',
  'line',
  'water_supply_line',
  'raw_water_line',
  'point',
  'water_supply_point',
  'raw_water_point',
  'gs_pump_station',
  'raw_water_pump_station',
];

/** 图层 toggleKey -> 接口返回 facilityTypeCode 过滤列表 */
export const FACILITY_MAP_DOT_TOGGLE_TYPE_CODES = {
  waterPlant: ['water_supply_plant'],
  pipeline: ['line', 'water_supply_line', 'raw_water_line'],
  network: ['point', 'water_supply_point', 'raw_water_point'],
  pumpStation: ['gs_pump_station'],
  originalWaterPumpStation: ['raw_water_pump_station'],
};

export const FACILITY_MAP_DOT_TOGGLE_KEYS = Object.keys(FACILITY_MAP_DOT_TOGGLE_TYPE_CODES);

export function isFacilityMapDotApi(url) {
  return /waterVolume\/facilityMapDot/i.test(String(url || ''));
}

export function resolveFacilityMapDotTypeCodes(options = {}) {
  const { toggleKey, facilityTypeCodes, params = {} } = options;

  if (Array.isArray(facilityTypeCodes) && facilityTypeCodes.length) {
    return facilityTypeCodes;
  }

  if (Array.isArray(params.facilityTypeCodes) && params.facilityTypeCodes.length) {
    return params.facilityTypeCodes;
  }

  if (toggleKey && FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey]) {
    return FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey];
  }

  return null;
}

export function buildFacilityMapDotParams(params = {}, toggleKey) {
  const defaultSubTypes =
    toggleKey && FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey]
      ? FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey]
      : FACILITY_MAP_DOT_ALL_SUBTYPES;

  return {
    monitorItemCodes: params.monitorItemCodes ?? [],
    waterPlantFacilityIds: params.waterPlantFacilityIds ?? [],
    facilitySubTypes: params.facilitySubTypes?.length
      ? params.facilitySubTypes
      : defaultSubTypes,
  };
}

function resolveFactorValues(item = {}) {
  if (Array.isArray(item.flowValues) && item.flowValues.length) {
    return item.flowValues;
  }

  if (Array.isArray(item.factorValues) && item.factorValues.length) {
    return item.factorValues;
  }

  return [];
}

function hasGeometry(item = {}) {
  const geometryInfo = item.geometryInfo;
  return Boolean(
    geometryInfo?.lngLats ||
      geometryInfo?.coordinates ||
      geometryInfo?.center ||
      item.lngLats ||
      item.lngLat,
  );
}

function matchesMonitorItemCode(factor = {}, monitorItemCode) {
  if (!monitorItemCode) {
    return true;
  }

  const code = String(monitorItemCode);
  return (
    String(factor.monitorItemCode || '') === code ||
    String(factor.factorCode || '') === code
  );
}

export function flattenFacilityMapDotItem(item = {}) {
  const factorValues = resolveFactorValues(item);
  const id = item.facilityId || item.id;
  const name = item.facilityName || item.name || item.facilityCode;

  const normalized = {
    ...item,
    id,
    facilityId: item.facilityId || id,
    name,
    facilityName: name,
    factorValues,
    realStatus: item.realStatus,
    geometryInfo: item.geometryInfo,
  };

  normalized.onAlarm = resolveDeviceValuesAlarm(normalized);
  normalized.alarm = normalized.onAlarm;
  normalized.status = resolveDeviceValuesMapStatus(normalized);

  return normalized;
}

export function normalizeFacilityMapDotList(res, afterGetData, options = {}) {
  const next = typeof afterGetData === 'function' ? afterGetData(res) : res;

  if (!next || !Array.isArray(next.data)) {
    return next;
  }

  const isSuccess = next.result === 0 || next.result === '0';
  if (!isSuccess && !next.data.length) {
    return next;
  }

  const typeCodes = resolveFacilityMapDotTypeCodes(options);
  const monitorItemCodes = options.monitorItemCodes ?? options.params?.monitorItemCodes;

  return {
    ...next,
    data: next.data
      .map(flattenFacilityMapDotItem)
      .filter((item) => {
        if (!typeCodes?.length) {
          return true;
        }
        return typeCodes.includes(item.facilityTypeCode);
      })
      .map((item) => {
        if (!monitorItemCodes?.length || !item.factorValues?.length) {
          return item;
        }

        const codes = (Array.isArray(monitorItemCodes) ? monitorItemCodes : [monitorItemCodes]).map(
          String,
        );
        const factorValues = item.factorValues.filter((factor) =>
          codes.some((code) => matchesMonitorItemCode(factor, code)),
        );

        if (!factorValues.length) {
          return null;
        }

        return {
          ...item,
          factorValues,
        };
      })
      .filter(Boolean)
      .filter((item) => hasGeometry(item)),
  };
}

function inferToggleKeyFromIdentity(identity = '') {
  if (/waterplant|水厂监测|scjcd|water_plant_monitor/i.test(identity)) {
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
  return null;
}

export function resolveFacilityMapDotToggleKey(layer = {}) {
  if (layer.toggleKey && FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[layer.toggleKey]) {
    return layer.toggleKey;
  }

  const identity = String(layer.id || layer.code || layer.name || '').toLowerCase();
  return inferToggleKeyFromIdentity(identity);
}

function buildFacilityMapDotLayerConfig(toggleKey, meta = {}) {
  const { params: metaParams, styleOption, ...layerMeta } = meta;
  const facilityTypeCodes = FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey] || [];

  return {
    type: 'DeviceLayer',
    toggleKey,
    url: FACILITY_MAP_DOT_API,
    method: 'post',
    code: facilityTypeCodes[0] || toggleKey,
    facilityTypeCodes,
    styleOption: styleOption || {},
    ...layerMeta,
    params: buildFacilityMapDotParams(metaParams, toggleKey),
  };
}

/** 五类水量监测点默认图层配置（后端未下发时可 merge 进 layerConfig） */
export function buildFacilityMapDotLayerConfigs(overrides = {}) {
  const labels = {
    waterPlant: { id: 'WATER_PLANT_MONITOR', name: '水厂监测点' },
    pipeline: { id: 'PIPELINE_MONITOR', name: '管线监测点' },
    network: { id: 'NETWORK_MONITOR', name: '管网监测点' },
    pumpStation: { id: 'PUMP_STATION_MONITOR', name: '供水泵站监测点' },
    originalWaterPumpStation: {
      id: 'RAW_PUMP_STATION_MONITOR',
      name: '原水泵站监测点',
    },
  };

  return FACILITY_MAP_DOT_TOGGLE_KEYS.map((toggleKey) =>
    buildFacilityMapDotLayerConfig(toggleKey, {
      ...(labels[toggleKey] || {}),
      ...(overrides[toggleKey] || {}),
    }),
  );
}

function collectToggleKeys(items = [], keys = new Set()) {
  items.forEach((item) => {
    const toggleKey = resolveFacilityMapDotToggleKey(item);
    if (toggleKey) {
      keys.add(toggleKey);
    }
    if (item.children?.length) {
      collectToggleKeys(item.children, keys);
    }
  });
  return keys;
}

/** 将默认 facilityMapDot 图层合并进已有配置（仅补缺失 toggleKey） */
export function mergeFacilityMapDotLayers(layerConfig = []) {
  const config = Array.isArray(layerConfig) ? layerConfig : [];
  const existingKeys = collectToggleKeys(config);
  const missing = buildFacilityMapDotLayerConfigs().filter(
    (item) => !existingKeys.has(item.toggleKey),
  );

  return missing.length ? [...config, ...missing] : config;
}

export {
  DEVICE_VALUES_ALARM_STATUS,
  isDeviceOnline,
  resolveDeviceValuesIconColor,
};
