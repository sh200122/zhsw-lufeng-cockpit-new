function hasPointGeometry(item = {}) {
  const geometry = item.geometryInfo || item.geometry;
  if (!geometry?.lngLats) {
    return false;
  }

  const shapeType = String(geometry.shapeType || geometry.type || 'point').toLowerCase();
  return shapeType === 'point';
}

export function normalizeGeometryInfo(geometry) {
  if (!geometry) {
    return geometry;
  }

  return {
    ...geometry,
    type: geometry.type || geometry.shapeType || 'point',
    coordType: geometry.coordType || geometry.coordinateType || 'wgs84',
    lngLats: geometry.lngLats,
  };
}

export function flattenBusinessHallFacilityItem(item = {}) {
  const geometryInfo = normalizeGeometryInfo(item.geometryInfo || item.geometry);
  const { geometry: _geometry, ...rest } = item;

  return {
    ...rest,
    facilityId: item.facilityId || item.id,
    facilityName: item.facilityName || item.name,
    geometryInfo,
  };
}

export function isBusinessHallLayerConfig(item = {}) {
  const layerKey = String(item.id || item.key || '');
  const layerName = String(item.name || '');

  return /^(YYS|营业厅)$/i.test(layerKey) || /营业厅|营业所/i.test(layerName);
}

export function hasBusinessHallGeometryField(data = []) {
  return Array.isArray(data) && data.some((item) => item?.geometry !== undefined && !item.geometryInfo);
}

/**
 * 营业厅/营业所列表接口归一化：
 * - 仅保留带有效点坐标的记录（过滤无 geometry 的片区等）
 * - geometry -> geometryInfo，供 ol-map createGeoJson 使用
 */
export function normalizeBusinessHallFacilityList(res, afterGetData) {
  const next = typeof afterGetData === 'function' ? afterGetData(res) : res;

  if (!next || !Array.isArray(next.data)) {
    return next;
  }

  const isSuccess = next.result === 0 || next.result === '0';
  if (!isSuccess && !next.data.length) {
    return next;
  }

  return {
    ...next,
    data: next.data.map(flattenBusinessHallFacilityItem).filter(hasPointGeometry),
  };
}

/** 营业厅/营业所类自定义设施接口（返回 geometry + name，非标准 jcss facility/list） */
export function isBusinessHallFacilityApi(url) {
  return /business\/place|dma\/business|businessHall|serviceHall|营业|yys/i.test(String(url || ''));
}

export function shouldNormalizeBusinessHallFacility(options = {}) {
  const { url, normalizeBusinessHall, layerConfig, res } = options;

  if (normalizeBusinessHall) {
    return true;
  }

  if (isBusinessHallFacilityApi(url) || isBusinessHallLayerConfig(layerConfig)) {
    return true;
  }

  const data = res?.data;
  return hasBusinessHallGeometryField(data);
}

export function resolveBusinessHallAfterGetData(options = {}) {
  const { url, normalizeBusinessHall, layerConfig, afterGetData } = options;

  return (res) => {
    const shouldNormalize = shouldNormalizeBusinessHallFacility({
      url,
      normalizeBusinessHall,
      layerConfig,
      res,
    });

    if (!shouldNormalize) {
      return typeof afterGetData === 'function' ? afterGetData(res) : res;
    }

    return normalizeBusinessHallFacilityList(res, afterGetData);
  };
}
