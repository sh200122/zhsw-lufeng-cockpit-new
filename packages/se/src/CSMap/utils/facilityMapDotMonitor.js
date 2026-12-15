import { normalizeProperties } from './adaptFeature';
import { resolveDeviceValuesIconColor } from './deviceValues';
import {
  FACILITY_MAP_DOT_TOGGLE_TYPE_CODES,
  isFacilityMapDotApi,
  resolveFacilityMapDotToggleKey,
} from './facilityMapDot';
import { VARIANT_ACCENT_FALLBACK } from './labelAccent';
import { resolvePointName } from './pressureMonitor';

export const OUTLET_FLOW_NOW_MONITOR_CODES = ['w_wv_out_now'];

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

function resolveFactorList(item = {}) {
  return item.factorValues || item.flowValues || item.dataList;
}

export function matchesOutletFlowNowFactor(factor = {}) {
  const monitorCode = String(factor.monitorItemCode || '');
  const factorCode = String(factor.factorCode || '');

  if (OUTLET_FLOW_NOW_MONITOR_CODES.includes(monitorCode)) {
    return true;
  }

  return /^w_flow_now_out/i.test(factorCode);
}

export function resolveOutletFlowNowValue(item = {}) {
  const factorList = resolveFactorList(item);
  if (!Array.isArray(factorList) || !factorList.length) {
    return null;
  }

  const matched =
    factorList.find(matchesOutletFlowNowFactor) ||
    factorList.find((factor) =>
      /瞬时.*(出水|流量)|出水量.*瞬时/i.test(
        String(factor.factorName || factor.monitorItemName || ''),
      ),
    );

  if (!matched) {
    return null;
  }

  const value = matched.formatValue ?? matched.value ?? matched.monitorValue;
  if (value == null || value === '') {
    return null;
  }

  return {
    value,
    unit: matched.unit || 'm³/h',
  };
}

export function isFacilityMapDotLayer(layer = {}, layerMeta = layer) {
  if (layer.show === false) {
    return false;
  }

  const toggleKey = resolveFacilityMapDotToggleKey(layerMeta);
  if (toggleKey && FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[toggleKey]) {
    return true;
  }

  return isFacilityMapDotApi(layerMeta.url || layer.url);
}

function resolvePointVariant(toggleKey) {
  if (toggleKey === 'waterPlant') {
    return 'water_plant';
  }

  if (toggleKey === 'pumpStation' || toggleKey === 'originalWaterPumpStation') {
    return 'pump_station';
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
      if (color && isFacilityMapDotLayer(item, item)) {
        [item.id, item.key, item.code, item.name, item.toggleKey]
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

  const candidates = [
    layer?.key,
    layer?._options?.toggleKey,
    layer?._options?.id,
    layer?._options?.code,
    layer?.name,
  ];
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

function collectLabelLayerKeys(layerConfigs = []) {
  const keys = new Set();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      if (isFacilityMapDotLayer(item, item)) {
        [item.id, item.key, item.code, item.name, item.toggleKey]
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

  const candidates = [
    layer.key,
    layer.name,
    layer._options?.toggleKey,
    layer._options?.id,
    layer._options?.code,
    layer._options?.url,
  ]
    .filter(Boolean)
    .map((value) => [String(value), String(value).toUpperCase(), String(value).toLowerCase()])
    .flat();

  if (layerKeys.size && candidates.some((value) => layerKeys.has(value))) {
    return true;
  }

  return isFacilityMapDotLayer(layer, layer._options || {});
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

function resolvePointAccentColor(normalized, layer, layerColorMap, variant) {
  if (normalized.realStatus != null) {
    const styleOption = layer?._options?.styleOption || layer?.styleOption || {};
    return resolveDeviceValuesIconColor(normalized, styleOption);
  }

  return resolveLayerIconColor(layer, layerColorMap) || VARIANT_ACCENT_FALLBACK[variant];
}

function normalizeFacilityMapDotPoint(item, index, layer, layerColorMap, toggleKey) {
  const normalized = normalizeProperties(item);
  const data = resolveGeometryLngLat(normalized);
  const name = resolvePointName(normalized);
  const flowInfo = resolveOutletFlowNowValue(normalized);
  const variant = resolvePointVariant(toggleKey);

  if (!data) {
    return null;
  }

  const id = normalized.facilityId || normalized.id;
  if (id == null || id === '') {
    return null;
  }

  return {
    id: String(id),
    data,
    name: name || '-',
    variant,
    accentColor: resolvePointAccentColor(normalized, layer, layerColorMap, variant),
    pressure: flowInfo?.value ?? '-',
    unit: flowInfo?.unit || 'm³/h',
  };
}

export function collectFacilityMapDotPoints(map, options = {}) {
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

    const toggleKey = resolveFacilityMapDotToggleKey(layer._options || layer);
    const dataList = collectLayerItems(layer);
    dataList.forEach((item, index) => {
      const point = normalizeFacilityMapDotPoint(
        item,
        index,
        layer,
        layerColorMap,
        toggleKey,
      );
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
