/**
 * 将 Cesium Property / ConstantProperty 解包为普通 JS 值
 */
export function unwrapCesiumValue(value) {
  if (value == null || typeof value !== 'object') {
    return value;
  }

  const isCesiumProperty =
    typeof value.getValue === 'function' ||
    (Object.prototype.hasOwnProperty.call(value, '_value') &&
      Object.prototype.hasOwnProperty.call(value, '_definitionChanged'));

  if (isCesiumProperty) {
    if (typeof value.getValue === 'function') {
      try {
        return unwrapCesiumValue(value.getValue());
      } catch (e) {
        return unwrapCesiumValue(value._value);
      }
    }
    return unwrapCesiumValue(value._value);
  }

  if (Array.isArray(value)) {
    return value.map(unwrapCesiumValue);
  }

  const result = {};
  Object.keys(value).forEach((key) => {
    result[key] = unwrapCesiumValue(value[key]);
  });
  return result;
}

export function normalizeProperties(properties) {
  if (!properties || typeof properties !== 'object') {
    return {};
  }

  return unwrapCesiumValue(properties);
}

export function isCesiumMapFeature(feature) {
  if (!feature || typeof feature !== 'object') {
    return false;
  }

  return Boolean(
    feature._billboard ||
      feature._properties ||
      feature._polygon ||
      feature._polyline ||
      feature._position ||
      feature.constructor?.name === 'Entity' ||
      feature instanceof Object && feature.id && feature._definitionChanged,
  );
}

/**
 * 从要素属性中提取设施/设备 ID（纯字符串/数字）
 */
/** 从设施点位属性中提取 facilityId（不含通用 id 回退） */
export function resolveFacilityPointId(properties) {
  for (const key of ['facilityId', 'facility_id']) {
    const id = unwrapCesiumValue(properties?.[key]);
    if (id != null && id !== '' && typeof id !== 'object') {
      return id;
    }
  }
  return undefined;
}

export function extractFacilityId(properties, valueField) {
  if (!properties || typeof properties !== 'object') {
    return undefined;
  }

  const candidates = [
    valueField && properties[valueField],
    properties.facilityId,
    properties.facility_id,
    properties.id,
  ].filter((item) => item != null && item !== '');

  for (const candidate of candidates) {
    const id = unwrapCesiumValue(candidate);
    if (id != null && id !== '' && typeof id !== 'object') {
      return id;
    }
  }

  return undefined;
}

/**
 * 将 Cesium / WMS 要素适配为 ol-map-layer Template 可识别的 OpenLayers 风格对象
 */
export function getFeatureProperties(feature, map) {
  if (!feature) {
    return {};
  }

  // Cesium 要素始终从 map.getProperties 读取最新业务属性
  if (isCesiumMapFeature(feature) && map?.getProperties) {
    const fromMap = normalizeProperties(map.getProperties(feature) || {});
    if (Object.keys(fromMap).length) {
      return fromMap;
    }
  }

  if (feature.values_ && Object.keys(feature.values_).length) {
    return normalizeProperties(feature.values_);
  }

  if (typeof feature.getProperties === 'function') {
    const fromGet = feature.getProperties() || {};
    if (Object.keys(fromGet).length) {
      return normalizeProperties(fromGet);
    }
  }

  if (map?.getProperties) {
    const fromMap = map.getProperties(feature);
    if (fromMap && Object.keys(fromMap).length) {
      return normalizeProperties(fromMap);
    }
  }

  if (feature.data?.properties) {
    return normalizeProperties(feature.data.properties);
  }

  if (feature.properties) {
    const props = feature.properties;
    return normalizeProperties(props.properties || props);
  }

  return {};
}

/** 供 ol-map-layer getStyle 使用的只读 feature 包装，不污染 Cesium entity */
export function wrapFeatureForOlStyle(feature, map) {
  const properties = getFeatureProperties(feature, map);
  return {
    getProperties: () => properties,
  };
}

export function adaptFeature(feature, map) {
  if (!feature) {
    return feature;
  }

  const properties = getFeatureProperties(feature, map);

  return {
    ...feature,
    values_: properties,
    getProperties: () => getFeatureProperties(feature, map),
  };
}
