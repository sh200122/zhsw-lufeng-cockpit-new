import { getFeatureProperties, normalizeProperties } from './adaptFeature';
import { flattenMainControlFacilityItem } from './mainControlFacility';
import { VARIANT_ACCENT_FALLBACK } from './labelAccent';
import { resolveDeviceValuesIconColor } from './deviceValues';
import { flyToEntityWithScreenOffset } from './cesiumHelpers';

function unwrapFacilityRecord(item = {}) {
  if (item.facilityInfo && typeof item.facilityInfo === 'object') {
    return flattenMainControlFacilityItem(item);
  }
  return item;
}

function parseLngLatPair(value) {
  if (value == null) {
    return null;
  }

  if (Array.isArray(value)) {
    if (value.length >= 2 && typeof value[0] === 'number' && typeof value[1] === 'number') {
      return [value[0], value[1]];
    }
    return parseLngLatPair(value[0]);
  }

  if (typeof value === 'string') {
    const parts = value
      .split(/[,;]/)
      .map((item) => Number(item.trim()))
      .filter((item) => Number.isFinite(item));

    if (parts.length >= 2) {
      return [parts[0], parts[1]];
    }
  }

  return null;
}

export function resolveGeometryLngLat(item = {}) {
  const geometryInfo =
    item.geometryInfo || item.installLocationDTO || item.installLocation || item.location;
  const fromGeometry =
    parseLngLatPair(geometryInfo?.lngLats) ||
    parseLngLatPair(geometryInfo?.coordinates) ||
    parseLngLatPair(geometryInfo?.center);

  if (fromGeometry) {
    return fromGeometry;
  }

  const coords = item.geometry?.coordinates;
  if (Array.isArray(coords) && coords.length >= 2) {
    return [coords[0], coords[1]];
  }

  return parseLngLatPair(item.lngLats) || parseLngLatPair(item.lngLat);
}

export function resolvePointName(item = {}) {
  const data = unwrapFacilityRecord(item);
  const name =
    data.name ||
    data.deviceName ||
    data.facilityName ||
    data.facilityCode ||
    data.title ||
    data.label ||
    data.monitorPointName;

  if (name == null || name === '') {
    return null;
  }

  return String(name);
}

const OUTLET_PRESSURE_MONITOR_CODES = ['w_pressure_out'];
const FLOW_NOW_MONITOR_CODES = ['w_flow_now', 'w_wv_out_now'];
const WATER_QUALITY_MONITOR_CODE_PATTERN = /^w_wq/i;

function matchesOutletPressureFactor(factor = {}) {
  const monitorCode = String(factor.monitorItemCode || '');
  const opcCode = String(factor.opcCode || '');
  const factorCode = String(factor.factorCode || '');

  if (OUTLET_PRESSURE_MONITOR_CODES.includes(monitorCode)) {
    return true;
  }

  if (OUTLET_PRESSURE_MONITOR_CODES.includes(opcCode)) {
    return true;
  }

  return /^w_pressure_out/i.test(factorCode);
}

function resolveFactorList(item = {}) {
  return (
    item.dataList ||
    item.factorValues ||
    item.monitorFactorValues ||
    item.factors
  );
}

export function resolvePressureValue(item = {}) {
  const factorList = resolveFactorList(item);
  if (Array.isArray(factorList) && factorList.length) {
    const matched =
      factorList.find(matchesOutletPressureFactor) ||
      factorList.find((factor) =>
        /压力|yl|mpa/i.test(String(factor.factorName || factor.monitorItemName || '')),
      ) ||
      factorList[0];

    if (matched) {
      const pressure = matched.formatValue ?? matched.value ?? matched.monitorValue;
      if (pressure != null && pressure !== '') {
        return {
          pressure,
          unit: matched.unit || 'MPa',
        };
      }
    }
  }

  const pressure = item.pressure ?? item.formatValue ?? item.monitorValue ?? item.value;
  if (pressure == null || pressure === '') {
    return null;
  }

  return {
    pressure,
    unit: item.unit || 'MPa',
  };
}

function matchesFlowNowFactor(factor = {}) {
  const monitorCode = String(factor.monitorItemCode || '');
  const opcCode = String(factor.opcCode || '');
  const factorCode = String(factor.factorCode || '');

  if (FLOW_NOW_MONITOR_CODES.includes(monitorCode) || FLOW_NOW_MONITOR_CODES.includes(opcCode)) {
    return true;
  }

  return /^w_flow_now/i.test(factorCode);
}

export function resolveFlowValue(item = {}) {
  const factorList = resolveFactorList(item);
  if (Array.isArray(factorList) && factorList.length) {
    const matched =
      factorList.find(matchesFlowNowFactor) ||
      factorList.find((factor) =>
        /瞬时.*流量|流量.*瞬时/i.test(String(factor.factorName || factor.monitorItemName || '')),
      );

    if (matched) {
      const value = matched.formatValue ?? matched.value ?? matched.monitorValue;
      if (value != null && value !== '') {
        return {
          value,
          unit: matched.unit || 'm³/h',
        };
      }
    }
  }

  const value = item.formatValue ?? item.monitorValue ?? item.value ?? item.flow;
  if (value == null || value === '') {
    return null;
  }

  return {
    value,
    unit: item.unit || 'm³/h',
  };
}

function matchesWaterQualityFactor(factor = {}) {
  const monitorCode = String(factor.monitorItemCode || '');
  const opcCode = String(factor.opcCode || '');
  const factorCode = String(factor.factorCode || '');

  return (
    WATER_QUALITY_MONITOR_CODE_PATTERN.test(monitorCode) ||
    WATER_QUALITY_MONITOR_CODE_PATTERN.test(opcCode) ||
    WATER_QUALITY_MONITOR_CODE_PATTERN.test(factorCode)
  );
}

export function resolvePrimaryWaterQualityValue(item = {}) {
  const factorList = resolveFactorList(item);
  if (!Array.isArray(factorList) || !factorList.length) {
    return null;
  }

  const matched =
    factorList.find(matchesWaterQualityFactor) ||
    factorList.find((factor) => factor.formatValue != null || factor.value != null);

  if (!matched) {
    return null;
  }

  const value = matched.formatValue ?? matched.value ?? matched.monitorValue;
  if (value == null || value === '') {
    return null;
  }

  const label =
    matched.monitorItemName || matched.factorName || matched.name || '实时水质';

  return {
    value,
    unit: matched.unit || '',
    label,
  };
}

export function resolveMonitorDisplayValue(normalized, layerMeta = {}) {
  const identity = getLayerIdentity(layerMeta);

  if (/flow_station|流量监测|llj/i.test(identity)) {
    const flowInfo = resolveFlowValue(normalized);
    return {
      pressure: flowInfo?.value ?? '-',
      unit: flowInfo?.unit || 'm³/h',
      pressurePrefix: '实时流量：',
      showPressure: true,
    };
  }

  if (/water_quality|水质监测|szz/i.test(identity)) {
    const qualityInfo = resolvePrimaryWaterQualityValue(normalized);
    if (!qualityInfo) {
      return {
        pressure: '-',
        unit: '',
        pressurePrefix: '实时水质：',
        showPressure: false,
      };
    }

    return {
      pressure: qualityInfo.value,
      unit: qualityInfo.unit,
      pressurePrefix: `${qualityInfo.label}：`,
      showPressure: true,
    };
  }

  const pressureInfo = resolvePressureValue(normalized);
  return {
    pressure: pressureInfo?.pressure ?? '-',
    unit: pressureInfo?.unit || 'MPa',
    pressurePrefix: '实时压力：',
    showPressure: true,
  };
}

function resolvePointVariant(item = {}, layer = {}) {
  const identity = getLayerIdentity({ ...item, ...layer._options, ...layer });
  const type = layer._options?.type || layer.type;

  if (/爆管|alarm/i.test(identity) || item.alarm) {
    return 'alarm';
  }

  if (isMainControlLayer(layer, layer._options || {})) {
    return 'mainControl';
  }

  if (/加压|泵站|pump|bz/i.test(identity) || (type === 'FacilityLayer' && /pump/i.test(identity))) {
    return 'pump_station';
  }

  if (/水厂|plant|sc/i.test(identity)) {
    return 'water_plant';
  }

  if (/flow_station|流量监测|llj/i.test(identity)) {
    return 'pressure';
  }

  if (/water_quality|水质监测|szz/i.test(identity)) {
    return 'pressure';
  }

  return 'pressure';
}

function collectLayerColorMap(layerConfigs = []) {
  const colorMap = new Map();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      const color = item.styleOption?.color;
      if (color && isPointLabelLayer(item, item)) {
        [item.id, item.key, item.code, item.name]
          .filter(Boolean)
          .forEach((value) => {
            colorMap.set(String(value), color);
            colorMap.set(String(value).toUpperCase(), color);
            colorMap.set(String(value).toLowerCase(), color);
          });
      }

      if (item.children?.length) {
        walk(item.children);
      }
    });
  }

  walk(layerConfigs);
  return colorMap;
}

function resolveLayerIconColor(layer, layerColorMap) {
  const fromOptions = layer?._options?.styleOption?.color || layer?.styleOption?.color;
  if (fromOptions) {
    return fromOptions;
  }

  const candidates = [layer?.key, layer?._options?.id, layer?._options?.code, layer?.name];
  for (const candidate of candidates) {
    if (!candidate) {
      continue;
    }
    const color =
      layerColorMap.get(String(candidate)) ||
      layerColorMap.get(String(candidate).toUpperCase()) ||
      layerColorMap.get(String(candidate).toLowerCase());
    if (color) {
      return color;
    }
  }

  return null;
}

function getLayerIdentity(layer = {}) {
  return String(layer.id || layer.key || layer.code || layer.name || '').toLowerCase();
}

export function isMainControlLayer(layer = {}, layerMeta = layer) {
  if (layer.show === false) {
    return false;
  }

  const identity = getLayerIdentity(layerMeta);
  const type = layerMeta.type || layer.type;

  if (layerMeta.toggleKey === 'mainControl' || layer.toggleKey === 'mainControl') {
    return true;
  }

  if (type === 'FacilityLayer' && /ylzkd|压力主控|主控点/i.test(identity)) {
    return true;
  }

  return false;
}

export function isPressureLayer(layer = {}, layerMeta = layer) {
  if (layer.show === false) {
    return false;
  }

  const identity = getLayerIdentity(layerMeta);
  const type = layerMeta.type || layer.type;

  if (layerMeta.toggleKey === 'pressure' || layer.toggleKey === 'pressure') {
    return true;
  }

  if (type === 'MonitorPointLayer') {
    return true;
  }

  if (type === 'WaterSupplyPointLayer' && /pressure|压力|yl/i.test(identity)) {
    return true;
  }

  if (type === 'DeviceLayer' && /pressure|压力|yl/i.test(identity)) {
    return true;
  }

  if (type === 'DeviceLayer' && /flow_station|流量监测|llj/i.test(identity)) {
    return true;
  }

  if (type === 'DeviceLayer' && /water_quality|水质监测|szz/i.test(identity)) {
    return true;
  }

  return false;
}

function isPointLabelLayer(layer, layerMeta) {
  return isPressureLayer(layer, layerMeta) || isMainControlLayer(layer, layerMeta);
}

function collectLabelLayerKeys(layerConfigs = []) {
  const keys = new Set();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      if (isPointLabelLayer(item, item)) {
        [item.id, item.key, item.code, item.name]
          .filter(Boolean)
          .forEach((value) => {
            keys.add(String(value));
            keys.add(String(value).toUpperCase());
            keys.add(String(value).toLowerCase());
          });
      }

      if (item.children?.length) {
        walk(item.children);
      }
    });
  }

  walk(layerConfigs);
  return keys;
}

function matchesLabelRuntimeLayer(layer, layerKeys) {
  if (!layer || layer.show === false) {
    return false;
  }

  const candidates = [layer.key, layer.name, layer._options?.id, layer._options?.code]
    .filter(Boolean)
    .map((value) => [String(value), String(value).toUpperCase(), String(value).toLowerCase()])
    .flat();

  if (layerKeys.size && candidates.some((value) => layerKeys.has(value))) {
    return true;
  }

  return isPointLabelLayer(layer, layer._options || {});
}

function collectLayerItems(layer) {
  if (Array.isArray(layer?.data) && layer.data.length) {
    return layer.data;
  }

  const features = layer?.geoJsonData?.features;
  if (!Array.isArray(features)) {
    return [];
  }

  return features.map((feature) => feature.properties || feature);
}

function resolveMonitorPointIdFromItem(item = {}) {
  const data = unwrapFacilityRecord(item);
  const id = data.id || data.bindingId || data.deviceId || data.facilityId;
  return id != null && id !== '' ? String(id) : null;
}

/** 从地图点击要素解析监测点 id，与 normalizeMonitorPoint 的 id 规则一致 */
export function resolveMonitorPointId(feature, map) {
  if (!feature) {
    return null;
  }

  const normalized = normalizeProperties(getFeatureProperties(feature, map));
  return resolveMonitorPointIdFromItem(normalized);
}

function resolvePressureAccentColor(normalized, layer, layerColorMap, variant) {
  if (normalized.realStatus != null) {
    const styleOption = layer?._options?.styleOption || layer?.styleOption || {};
    return resolveDeviceValuesIconColor(normalized, styleOption);
  }

  return resolveLayerIconColor(layer, layerColorMap) || VARIANT_ACCENT_FALLBACK[variant];
}

export function normalizeMonitorPoint(item, index, layer, layerColorMap) {
  const normalized = normalizeProperties(unwrapFacilityRecord(item));
  const data = resolveGeometryLngLat(normalized);
  const name = resolvePointName(normalized);
  const displayValue = resolveMonitorDisplayValue(normalized, { ...layer._options, ...layer });
  const variant = resolvePointVariant(normalized, layer);

  if (!data) {
    return null;
  }

  return {
    id:
      resolveMonitorPointIdFromItem(normalized) ||
      `${layer?.key || layer?.id || 'pressure'}-${index}`,
    data,
    name: name || '-',
    variant,
    accentColor: resolvePressureAccentColor(normalized, layer, layerColorMap, variant),
    pressure: displayValue.pressure,
    unit: displayValue.unit,
    pressurePrefix: displayValue.pressurePrefix,
    showPressure: displayValue.showPressure,
  };
}

export function collectPressureMonitorPoints(map, options = {}) {
  const { layerConfigs } = options;

  if (!map?.layers?.getFeatureLayers || !map.getLayerByKey) {
    return [];
  }

  const layerColorMap = collectLayerColorMap(layerConfigs);
  const layerKeys = collectLabelLayerKeys(layerConfigs);
  const runtimeKeys = map.layers.getFeatureLayers() || [];
  const pointMap = new Map();

  runtimeKeys.forEach((key) => {
    const layer = map.getLayerByKey(key);
    if (!matchesLabelRuntimeLayer(layer, layerKeys)) {
      return;
    }

    const dataList = collectLayerItems(layer);
    dataList.forEach((item, index) => {
      const point = normalizeMonitorPoint(item, index, layer, layerColorMap);
      if (!point) {
        return;
      }

      const dedupeKey = String(point.id);
      if (!pointMap.has(dedupeKey)) {
        pointMap.set(dedupeKey, point);
      }
    });
  });

  return Array.from(pointMap.values());
}

function resolveFeatureCandidate(feature) {
  if (!feature) {
    return null;
  }

  return feature.entity || feature.feature || feature;
}

function matchesMonitorPointId(properties = {}, pointId) {
  const normalized = normalizeProperties(properties);
  return resolveMonitorPointIdFromItem(normalized) === String(pointId);
}

function findFeatureInLayer(layer, pointId, map) {
  const geoFeatures = layer?.geoJsonData?.features;
  if (Array.isArray(geoFeatures)) {
    for (const geoFeature of geoFeatures) {
      const properties = geoFeature.properties || geoFeature;
      if (matchesMonitorPointId(properties, pointId)) {
        return resolveFeatureCandidate(geoFeature);
      }
    }
  }

  const getFeatures = layer?.getFeatures?.bind(layer);
  if (getFeatures) {
    for (const feature of getFeatures()) {
      if (matchesMonitorPointId(getFeatureProperties(feature, map), pointId)) {
        return resolveFeatureCandidate(feature);
      }
    }
  }

  const entityCollections = [
    layer?.entities?.values,
    layer?.layerEntity?.entities?.values,
    layer?.dataSource?.entities?.values,
  ].filter(Array.isArray);

  for (const entities of entityCollections) {
    for (const entity of entities) {
      const properties = map?.getProperties ? map.getProperties(entity) : entity;
      if (matchesMonitorPointId(properties, pointId)) {
        return entity;
      }
    }
  }

  const dataList = collectLayerItems(layer);
  for (const item of dataList) {
    if (matchesMonitorPointId(item, pointId)) {
      return resolveFeatureCandidate(item);
    }
  }

  return null;
}

export function findPressureMonitorFeature(map, pointId, options = {}) {
  if (!map?.layers?.getFeatureLayers || !map.getLayerByKey || pointId == null || pointId === '') {
    return null;
  }

  const layerKeys = collectLabelLayerKeys(options.layerConfigs);
  const runtimeKeys = map.layers.getFeatureLayers() || [];

  for (const key of runtimeKeys) {
    const layer = map.getLayerByKey(key);
    if (!matchesLabelRuntimeLayer(layer, layerKeys)) {
      continue;
    }

    const feature = findFeatureInLayer(layer, pointId, map);
    if (feature) {
      return feature;
    }
  }

  for (const key of runtimeKeys) {
    const layer = map.getLayerByKey(key);
    if (!layer || layer.show === false) {
      continue;
    }

    const feature = findFeatureInLayer(layer, pointId, map);
    if (feature) {
      return feature;
    }
  }

  return null;
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function openMapFeaturePopup(map, feature, options = {}) {
  if (!map || !feature) {
    return;
  }

  map.showTemplate?.(feature);

  if (map.viewMode === '3D') {
    map.fitView?.({
      entity: feature,
      duration: options.duration ?? 1.5,
      height: options.height,
    });
    return;
  }

  map.fitView?.(feature);
}

function flyToPressureCoordinates(map, coordinates, options = {}) {
  if (!map || !Array.isArray(coordinates) || coordinates.length < 2) {
    return false;
  }

  const [lng, lat] = coordinates;
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
    return false;
  }

  const stubEntity = {
    geometryInfo: {
      lngLats: `${lng},${lat}`,
    },
  };

  flyToEntityWithScreenOffset(map, stubEntity, {
    height: options.height ?? map.fitViewHeight ?? 28000,
    pitch: options.pitch ?? -35,
    screenOffsetRatio: options.screenOffsetRatio ?? 0,
    duration: options.duration ?? 1.5,
  });

  return true;
}

export async function locatePressureMonitorPoint(map, pointId, options = {}) {
  if (!map || pointId == null || pointId === '') {
    return false;
  }

  const retryDelays = options.retry === false ? [] : [0, 300, 1200];
  let feature = null;

  for (const delay of retryDelays) {
    if (delay > 0) {
      await sleep(delay);
    }

    feature = findPressureMonitorFeature(map, pointId, options);
    if (feature) {
      break;
    }
  }

  if (feature) {
    openMapFeaturePopup(map, feature, options);
    return true;
  }

  if (options.searchText) {
    try {
      const { getMapFeatureInfoByText } = await import('@vtx/ol-map/lib/tools/Search');
      const groups = await getMapFeatureInfoByText(map, String(options.searchText));
      const normalizedPointId = String(pointId);

      for (const group of groups || []) {
        for (const item of group?.options || []) {
          const properties = item?.properties || item?.data?.properties || item;
          const value = String(item?.value ?? '');
          if (
            value === normalizedPointId ||
            matchesMonitorPointId(properties, normalizedPointId)
          ) {
            openMapFeaturePopup(map, item, options);
            return true;
          }
        }
      }
    } catch (error) {
      return flyToPressureCoordinates(map, options.coordinates, options);
    }
  }

  return flyToPressureCoordinates(map, options.coordinates, options);
}
