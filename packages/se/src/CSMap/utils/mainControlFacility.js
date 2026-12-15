/**
 * 主控设施绑定列表接口响应归一化
 * POST /cloud/zhsw-lufeng/api/mainControlFacilityBind/listWithFacilityInfo
 */
export function isMainControlFacilityApi(url) {
  return /mainControlFacilityBind\/listWithFacilityInfo/i.test(String(url || ''));
}

export function flattenMainControlFacilityItem(item = {}) {
  const info = item.facilityInfo || {};

  return {
    ...item,
    ...info,
    bindingId: item.id,
    facilityId: info.id || item.facilityId,
    id: item.id || info.id,
    name: info.name || item.name || item.facilityCode,
    facilityCode: item.facilityCode || info.code,
    facilityType: item.facilityType || info.typeCode,
    pressure: item.pressure,
    unit: item.unit || 'MPa',
    geometryInfo: info.geometryInfo || item.geometryInfo,
  };
}

export function normalizeMainControlFacilityList(res, afterGetData) {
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
      .map((item) => flattenMainControlFacilityItem(item))
      .filter((item) => item.geometryInfo),
  };
}
