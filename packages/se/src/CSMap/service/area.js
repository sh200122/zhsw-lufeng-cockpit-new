import http from '../../utils/request';

const PARTITION_GIS_URL = '/cloud/ecgs/api/dma/partition/setting/getPartitionGis';
const PARTITION_LIST_URL = '/cloud/ecgs/api/dma/partition/setting/list';

export async function fetchAreaData(params = {}) {
  const res = await http.get(PARTITION_GIS_URL, {
    body: params,
  });

  if (res?.result == '0' && Array.isArray(res?.data)) {
    return res.data;
  }

  return [];
}

export async function fetchAreaPartitionList(params = {}) {
  const res = await http.get(PARTITION_LIST_URL, {
    body: {
      needDeviceData: true,
      ...params,
    },
  });

  if (res?.result == '0' && Array.isArray(res?.data)) {
    return res.data;
  }

  return [];
}

export function mergeAreaPartitionMetrics(gisList = [], metricsList = []) {
  if (!Array.isArray(gisList) || !gisList.length || !Array.isArray(metricsList) || !metricsList.length) {
    return gisList;
  }

  const metricsById = new Map(
    metricsList.map((item) => [String(item.id), item]),
  );
  const metricsByCode = new Map(
    metricsList
      .filter((item) => item.code)
      .map((item) => [String(item.code), item]),
  );

  return gisList.map((item) => {
    const metrics =
      metricsById.get(String(item.id)) ||
      metricsByCode.get(String(item.code));

    if (!metrics) {
      return item;
    }

    return {
      ...item,
      lastMonthLeakageRate:
        metrics.lastMonthLeakageRate ?? item.lastMonthLeakageRate,
      deviceUpdateTime: metrics.deviceUpdateTime ?? item.deviceUpdateTime,
    };
  });
}

function closeLngLatsRing(lngLats) {
  if (!lngLats) {
    return lngLats;
  }

  const points = lngLats.split(';').filter(Boolean);

  if (points.length < 2) {
    return lngLats;
  }

  const first = points[0].trim();
  const last = points[points.length - 1].trim();

  if (first !== last) {
    return `${lngLats};${first}`;
  }

  return lngLats;
}

export function normalizeAreaFeatures(list = []) {
  return list
    .map((item) => {
      const { areaScope } = item;
      const lngLats = areaScope?.lngLats;

      if (!lngLats) {
        return null;
      }

      return {
        ...item,
        geometryInfo: {
          coordType: 'wgs84',
          lngLats,
          type: 'polygon',
        },
      };
    })
    .filter(Boolean);
}

/** 片区边界线（Polyline），用于规避贴地 Polygon outlineWidth 无效的问题 */
export function normalizeAreaBoundaryFeatures(list = []) {
  return list
    .map((item) => {
      const { areaScope } = item;
      const lngLats = areaScope?.lngLats;

      if (!lngLats) {
        return null;
      }

      return {
        ...item,
        geometryInfo: {
          coordType: 'wgs84',
          lngLats: closeLngLatsRing(lngLats),
          type: 'polyline',
        },
      };
    })
    .filter(Boolean);
}
