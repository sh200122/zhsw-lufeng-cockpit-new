import { normalizeProperties } from './adaptFeature';
import { isDeviceOnline, resolveDeviceValuesAlarm } from './deviceValues';
import {
  isFacilityAlarmStatus,
  resolveFacilityIconColor,
} from './facilityIconColor';
import { flattenMainControlFacilityItem } from './mainControlFacility';
import { resolvePointName, resolvePressureValue } from './pressureMonitor';

function isWaterPlantAlarm(normalized = {}) {
  const online = normalized.realStatus == null
    ? true
    : isDeviceOnline(normalized.realStatus);

  return online && (
    resolveDeviceValuesAlarm(normalized) || isFacilityAlarmStatus(normalized.status)
  );
}

function resolveWaterPlantVariant(normalized = {}) {
  return isWaterPlantAlarm(normalized) ? 'alarm' : 'water_plant';
}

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

function resolveGeometryLngLat(item = {}) {
  const geometryInfo = item.geometryInfo || item.installLocation || item.location;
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

function getLayerIdentity(layer = {}) {
  return String(layer.id || layer.key || layer.code || layer.name || '').toLowerCase();
}

export function isWaterPlantLayer(layer = {}, layerMeta = layer) {
  if (layer.show === false) {
    return false;
  }

  const identity = getLayerIdentity(layerMeta);
  const type = layerMeta.type || layer.type;

  if (layerMeta.toggleKey === 'plant' || layer.toggleKey === 'plant') {
    return true;
  }

  if (type === 'FacilityLayer' && /plant|水厂|sc|gs/i.test(identity)) {
    return true;
  }

  return false;
}

function collectLayerColorMap(layerConfigs = []) {
  const colorMap = new Map();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      const color = item.styleOption?.color;
      if (color && isWaterPlantLayer(item, item)) {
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

function collectRippleLayerKeys(layerConfigs = []) {
  const keys = new Set();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      if (isWaterPlantLayer(item, item)) {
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

function matchesRippleRuntimeLayer(layer, layerKeys) {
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

  return isWaterPlantLayer(layer, layer._options || {});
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

export function normalizeWaterPlantPoint(item, index, layer, layerColorMap) {
  const normalized = normalizeProperties(unwrapFacilityRecord(item));
  const data = resolveGeometryLngLat(normalized);
  const name = resolvePointName(normalized);
  const pressureInfo = resolvePressureValue(normalized);

  if (!data) {
    return null;
  }

  const id =
    normalized.id ||
    normalized.facilityId ||
    normalized.facility_id ||
    `${layer?.key || layer?.id || 'plant'}-${index}`;

  const styleOption = layer?._options?.styleOption || layer?.styleOption || {};

  return {
    id: String(id),
    data,
    name: name || '-',
    variant: resolveWaterPlantVariant(normalized),
    accentColor: resolveFacilityIconColor(normalized, styleOption),
    pressure: pressureInfo?.pressure ?? '-',
    unit: pressureInfo?.unit || 'MPa',
  };
}

export function collectWaterPlantPoints(map, options = {}) {
  const { layerConfigs } = options;

  if (!map?.layers?.getFeatureLayers || !map.getLayerByKey) {
    return [];
  }

  const layerKeys = collectRippleLayerKeys(layerConfigs);
  const layerColorMap = collectLayerColorMap(layerConfigs);
  const runtimeKeys = map.layers.getFeatureLayers() || [];
  const points = [];

  runtimeKeys.forEach((key) => {
    const layer = map.getLayerByKey(key);
    if (!matchesRippleRuntimeLayer(layer, layerKeys)) {
      return;
    }

    const dataList = collectLayerItems(layer);
    dataList.forEach((item, index) => {
      const point = normalizeWaterPlantPoint(item, index, layer, layerColorMap);
      if (point) {
        points.push(point);
      }
    });
  });

  return points;
}
