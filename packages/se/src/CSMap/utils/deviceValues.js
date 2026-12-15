/**
 * 设备实时因子接口响应归一化
 * GET /cloud/device/sdk/factor/realTime/deviceValues
 */

export const DEVICE_VALUES_API = '/cloud/device/sdk/factor/realTime/deviceValues';

export const DEVICE_VALUES_DEFAULT_COLORS = {
  online: '#3DFFD5',
  offline: '#fcfdff',
  alarm: '#E90F0F',
};

/** 未在配置中写 url 时，仍走 deviceValues 实时因子接口的设备类型 */
export const REALTIME_DEVICE_LAYER_CODES = {
  MANOMETER: 'w_pressure_out',
  FLOW_STATION: 'w_flow_now',
  WATER_QUALITY_DETECTOR: null,
};

const DEFAULT_DEVICE_MAP_API = '/cloud/device/deviceMap/list';

const WATER_QUALITY_MONITOR_CODE_PATTERN = /^w_wq/i;

function normalizeDeviceLayerCode(code = '') {
  return String(code || '').toUpperCase();
}

export function isRealtimeDeviceLayer(layer = {}) {
  if (layer.type !== 'DeviceLayer') {
    return false;
  }

  return Object.prototype.hasOwnProperty.call(
    REALTIME_DEVICE_LAYER_CODES,
    normalizeDeviceLayerCode(layer.code),
  );
}

/** 补齐后端未写 url / monitorItemCode 的实时监测图层配置 */
export function patchRealtimeDeviceLayerItem(layer = {}) {
  if (!isRealtimeDeviceLayer(layer)) {
    return layer;
  }

  const code = normalizeDeviceLayerCode(layer.code);
  const legacyParams = layer.params || {};
  const monitorItemCode = resolveDeviceValuesMonitorItemCode(code, legacyParams);
  const nextParams = { ...legacyParams };

  delete nextParams.status;
  delete nextParams.coordinateType;
  delete nextParams.deviceTypeId;

  if (monitorItemCode) {
    nextParams.monitorItemCode = monitorItemCode;
  } else {
    delete nextParams.monitorItemCode;
  }

  const shouldPatchUrl =
    !layer.url || isDefaultDeviceMapApi(layer.url) || isDeviceValuesApi(layer.url);

  return {
    ...layer,
    url: shouldPatchUrl ? DEVICE_VALUES_API : layer.url,
    params: nextParams,
  };
}

export function patchRealtimeDeviceLayers(layerConfig = []) {
  const config = Array.isArray(layerConfig) ? layerConfig : [];

  function walk(items) {
    return items.map((item) => {
      if (item.children?.length) {
        return {
          ...item,
          children: walk(item.children),
        };
      }

      return patchRealtimeDeviceLayerItem(item);
    });
  }

  return walk(config);
}

export function isDefaultDeviceMapApi(url) {
  return !url || /deviceMap\/list/i.test(String(url));
}

export function shouldUseDeviceValuesLayer({ code, url } = {}) {
  if (isDeviceValuesApi(url)) {
    return true;
  }

  if (!isDefaultDeviceMapApi(url)) {
    return false;
  }

  return Object.prototype.hasOwnProperty.call(
    REALTIME_DEVICE_LAYER_CODES,
    normalizeDeviceLayerCode(code),
  );
}

export function resolveDeviceValuesMonitorItemCode(code, params = {}) {
  if (params.monitorItemCode) {
    return params.monitorItemCode;
  }

  const monitorItemCode = REALTIME_DEVICE_LAYER_CODES[normalizeDeviceLayerCode(code)];
  return monitorItemCode || undefined;
}

export function buildDeviceValuesParams(code, params = {}) {
  const monitorItemCode = resolveDeviceValuesMonitorItemCode(code, params);
  const next = { tenantId: params.tenantId };

  if (monitorItemCode) {
    next.monitorItemCode = monitorItemCode;
  }

  return next;
}

function resolveDeviceTypeCandidates(item = {}) {
  const deviceInfo = item.deviceInfo || item.device || {};

  return [
    item.deviceTypeCode,
    item.deviceTypeId,
    item.typeCode,
    item.code,
    deviceInfo.deviceTypeCode,
    deviceInfo.deviceTypeId,
    deviceInfo.typeCode,
    deviceInfo.code,
  ]
    .filter((value) => value != null && value !== '')
    .map((value) => String(value).toUpperCase());
}

export function matchesDeviceLayerTypeCode(item = {}, deviceTypeCode) {
  if (!deviceTypeCode) {
    return true;
  }

  const expected = normalizeDeviceLayerCode(deviceTypeCode);
  return resolveDeviceTypeCandidates(item).some(
    (candidate) => candidate === expected || candidate.includes(expected),
  );
}

export function filterDeviceValuesByDeviceType(data = [], deviceTypeCode) {
  if (!deviceTypeCode || !Array.isArray(data)) {
    return data;
  }

  return data.filter((item) => matchesDeviceLayerTypeCode(item, deviceTypeCode));
}

/** deviceValues 接口 status：2=报警弹窗红色（cs-map judgeAbnormal） */
export const DEVICE_VALUES_ALARM_STATUS = 2;

export function isDeviceValuesApi(url) {
  return /factor\/realTime\/deviceValues/i.test(String(url || ''));
}

export function isDeviceOnline(realStatus) {
  return String(realStatus || '').toLowerCase() === 'online';
}

export function resolveDeviceValuesAlarm(item = {}) {
  if (item.onAlarm != null) {
    return Boolean(item.onAlarm);
  }

  const factor = item.factorValues?.[0];
  return Boolean(factor?.onAlarm || item.alarm);
}

export function resolveDeviceValuesIconColor(properties = {}, styleOption = {}) {
  const onlineColor =
    styleOption.onlineColor || styleOption.color || DEVICE_VALUES_DEFAULT_COLORS.online;
  const offlineColor = styleOption.offlineColor || DEVICE_VALUES_DEFAULT_COLORS.offline;
  const alarmColor = styleOption.alarmColor || DEVICE_VALUES_DEFAULT_COLORS.alarm;

  if (isDeviceOnline(properties.realStatus) && resolveDeviceValuesAlarm(properties)) {
    return alarmColor;
  }

  return isDeviceOnline(properties.realStatus) ? onlineColor : offlineColor;
}

export function resolveDeviceValuesMapStatus(item = {}) {
  return resolveDeviceValuesAlarm(item) ? DEVICE_VALUES_ALARM_STATUS : undefined;
}

/**
 * 兼容旧配置：YLJ_LX / 离线 只展示离线点，YLJ_ZC / 正常 只展示在线非报警点，YLJ_BJ / 报警 只展示在线报警点。
 * 合并为单图层（如 YLJ）时不做过滤，由 realStatus / onAlarm 动态着色。
 */
export function resolveDeviceValuesStatusFilter(layerId = '', layerName = '') {
  const identity = `${layerId} ${layerName}`.toLowerCase();

  if (/(?:^|[_-])(?:lx|offline)(?:$|[_-])|离线/.test(identity)) {
    return 'offline';
  }

  if (/(?:^|[_-])(?:bj|alarm)(?:$|[_-])|报警/.test(identity)) {
    return 'alarm';
  }

  if (/(?:^|[_-])(?:zc|online)(?:$|[_-])|正常/.test(identity)) {
    return 'online';
  }

  return null;
}

export function matchesDeviceValuesStatusFilter(item = {}, filter) {
  if (!filter) {
    return true;
  }

  const online = isDeviceOnline(item.realStatus);
  const onAlarm = resolveDeviceValuesAlarm(item);

  if (filter === 'online') {
    return online && !onAlarm;
  }

  if (filter === 'offline') {
    return !online;
  }

  if (filter === 'alarm') {
    return online && onAlarm;
  }

  return true;
}

export function filterDeviceValuesByStatus(data = [], filter) {
  if (!filter || !Array.isArray(data)) {
    return data;
  }

  return data.filter((item) => matchesDeviceValuesStatusFilter(item, filter));
}

function hasGeometry(item = {}) {
  return Boolean(
    item.geometryInfo ||
      item.installLocationDTO ||
      item.installLocation ||
      item.location ||
      item.lngLats ||
      item.lngLat ||
      item.geometry?.coordinates,
  );
}

function toGeometryInfo(source = {}) {
  const dto = source.installLocationDTO;
  if (dto?.lngLats) {
    return {
      type: dto.shapeType || dto.type || 'point',
      lngLats: dto.lngLats,
      coordType: dto.coordinateType || dto.coordType || 'wgs84',
    };
  }

  const geometryInfo =
    source.geometryInfo || source.installLocation || source.location;

  if (
    geometryInfo &&
    (geometryInfo.lngLats || geometryInfo.coordinates || geometryInfo.center)
  ) {
    return geometryInfo;
  }

  const lngLats = source.lngLats || source.lngLat;
  if (lngLats == null || lngLats === '') {
    return null;
  }

  return {
    type: 'point',
    lngLats: Array.isArray(lngLats) ? lngLats.join(',') : lngLats,
    coordType: source.coordType || source.coordinateType || 'wgs84',
  };
}

function resolveGeometryInfo(item = {}, deviceInfo = {}) {
  const source = deviceInfo.installLocationDTO ||
    deviceInfo.geometryInfo ||
    deviceInfo.installLocation ||
    deviceInfo.location
    ? deviceInfo
    : item;

  return toGeometryInfo(source);
}

function resolveFactorValues(item = {}) {
  if (Array.isArray(item.factorValues) && item.factorValues.length) {
    return item.factorValues;
  }

  if (Array.isArray(item.dataList) && item.dataList.length) {
    return item.dataList;
  }

  if (item.formatValue != null || item.monitorValue != null || item.monitorItemCode) {
    return [item];
  }

  return [];
}

export function flattenDeviceValuesItem(item = {}) {
  const deviceInfo = item.deviceInfo || item.device || item.facilityInfo || {};
  const factorValues = resolveFactorValues(item);
  const id =
    item.deviceId ||
    item.id ||
    deviceInfo.deviceId ||
    deviceInfo.id;
  const name =
    item.facilityName ||
    item.deviceName ||
    item.name ||
    deviceInfo.facilityName ||
    deviceInfo.deviceName ||
    deviceInfo.name;
  const normalized = {
    ...deviceInfo,
    ...item,
    id,
    deviceId: id,
    name,
    deviceName: name,
    realStatus: item.realStatus,
    factorValues,
    geometryInfo: resolveGeometryInfo(item, deviceInfo),
  };

  normalized.onAlarm = resolveDeviceValuesAlarm(normalized);
  normalized.alarm = normalized.onAlarm;
  normalized.status = resolveDeviceValuesMapStatus(normalized);

  return normalized;
}

function matchesMonitorItemCode(factor = {}, monitorItemCode) {
  if (!monitorItemCode) {
    return true;
  }

  const code = String(monitorItemCode);
  const factorMonitorCode = String(factor.monitorItemCode || '');
  const opcCode = String(factor.opcCode || '');
  const factorCode = String(factor.factorCode || '');

  if (factorMonitorCode === code || opcCode === code || factorCode === code) {
    return true;
  }

  // 出水压力图层兼容现场仅挂载 w_pressure 监测项的压力计
  if (code === 'w_pressure_out') {
    return (
      factorMonitorCode === 'w_pressure' ||
      opcCode === 'w_pressure' ||
      /^w_pressure/i.test(factorCode)
    );
  }

  // 流量监测点兼容 w_flow_now / w_wv_out_now 等瞬时流量编码
  if (code === 'w_flow_now') {
    return (
      factorMonitorCode === 'w_flow_now' ||
      opcCode === 'w_flow_now' ||
      factorMonitorCode === 'w_wv_out_now' ||
      /^w_flow_now/i.test(factorCode)
    );
  }

  return false;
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

function resolveWaterQualityFactorValues(factorValues = []) {
  if (!factorValues.length) {
    return factorValues;
  }

  const matched = factorValues.filter(matchesWaterQualityFactor);
  return matched.length ? matched : factorValues;
}

export function normalizeDeviceValuesList(res, afterGetData, monitorItemCode, deviceCode) {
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
    data: next.data
      .map(flattenDeviceValuesItem)
      .map((item) => {
        if (!monitorItemCode) {
          if (
            normalizeDeviceLayerCode(deviceCode) === 'WATER_QUALITY_DETECTOR' &&
            item.factorValues?.length
          ) {
            return {
              ...item,
              factorValues: resolveWaterQualityFactorValues(item.factorValues),
            };
          }

          return item;
        }

        if (!item.factorValues?.length) {
          return item;
        }

        const factorValues = item.factorValues.filter((factor) =>
          matchesMonitorItemCode(factor, monitorItemCode),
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
