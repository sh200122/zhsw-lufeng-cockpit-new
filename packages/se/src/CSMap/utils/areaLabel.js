function parsePolygonPoints(lngLats) {
  if (!lngLats) {
    return [];
  }

  if (Array.isArray(lngLats)) {
    if (lngLats.length >= 2 && typeof lngLats[0] === 'number') {
      if (lngLats.length === 2) {
        return [[lngLats[0], lngLats[1]]];
      }
      const pairs = [];
      for (let index = 0; index + 1 < lngLats.length; index += 2) {
        pairs.push([lngLats[index], lngLats[index + 1]]);
      }
      return pairs.filter(([lng, lat]) => Number.isFinite(lng) && Number.isFinite(lat));
    }
    return lngLats
      .map((pair) => parsePolygonPoints(pair))
      .flat()
      .filter(Boolean);
  }

  if (typeof lngLats !== 'string') {
    return [];
  }

  const trimmed = lngLats.trim();
  if (!trimmed) {
    return [];
  }

  if (trimmed.includes(';')) {
    return trimmed
      .split(';')
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const [lng, lat] = pair.split(',').map((value) => Number(value.trim()));
        if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
          return null;
        }
        return [lng, lat];
      })
      .filter(Boolean);
  }

  const values = trimmed
    .split(',')
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value));

  const pairs = [];
  for (let index = 0; index + 1 < values.length; index += 2) {
    pairs.push([values[index], values[index + 1]]);
  }

  return pairs;
}

export function computePolygonCentroid(lngLats) {
  const points = parsePolygonPoints(lngLats);

  if (!points.length) {
    return null;
  }

  if (points.length < 3) {
    const sum = points.reduce(
      (acc, [lng, lat]) => [acc[0] + lng, acc[1] + lat],
      [0, 0],
    );
    return [sum[0] / points.length, sum[1] / points.length];
  }

  let area = 0;
  let centroidLng = 0;
  let centroidLat = 0;

  for (let index = 0; index < points.length; index += 1) {
    const [lng0, lat0] = points[index];
    const [lng1, lat1] = points[(index + 1) % points.length];
    const cross = lng0 * lat1 - lng1 * lat0;
    area += cross;
    centroidLng += (lng0 + lng1) * cross;
    centroidLat += (lat0 + lat1) * cross;
  }

  area *= 0.5;

  if (Math.abs(area) < 1e-12) {
    const sum = points.reduce(
      (acc, [lng, lat]) => [acc[0] + lng, acc[1] + lat],
      [0, 0],
    );
    return [sum[0] / points.length, sum[1] / points.length];
  }

  return [centroidLng / (6 * area), centroidLat / (6 * area)];
}

function resolveAreaName(item = {}) {
  return (
    item.name ||
    item.partitionName ||
    item.dmaName ||
    item.dmaPartitionName ||
    item.partitionSettingName ||
    item.areaName ||
    item.label ||
    item.code ||
    item.partitionCode ||
    ''
  );
}

function resolveAreaCenter(item = {}) {
  const scope = item.areaScope || {};
  const fromScopeCenter = scope.center || scope.lngLat || scope.lngLats;

  if (Array.isArray(fromScopeCenter) && fromScopeCenter.length >= 2) {
    const [lng, lat] = fromScopeCenter;
    if (Number.isFinite(lng) && Number.isFinite(lat)) {
      return [lng, lat];
    }
  }

  if (typeof fromScopeCenter === 'string') {
    const [lng, lat] = fromScopeCenter.split(',').map((value) => Number(value.trim()));
    if (Number.isFinite(lng) && Number.isFinite(lat)) {
      return [lng, lat];
    }
  }

  return computePolygonCentroid(scope.lngLats);
}

function formatLeakageRate(value) {
  if (value == null || value === '') {
    return null;
  }

  const text = String(value).trim();
  if (!text) {
    return null;
  }

  if (text.includes('%')) {
    return text;
  }

  const numeric = Number(text);
  if (Number.isFinite(numeric)) {
    return `${numeric}%`;
  }

  return text;
}

function resolveMetricValue(item = {}) {
  const candidates = [
    item.lastMonthLeakageRate,
    item.lastMonthLossRate,
    item.monthLeakageRate,
    item.leakageRate,
    item.lossRate,
    item.leakRate,
    item.leakageRatio,
    item.lossRatio,
    item.extendMap?.lastMonthLeakageRate,
    item.extendMap?.leakageRate,
    item.extendMap?.lossRate,
    item.partitionMonitor?.leakageRate,
    item.partitionMonitor?.lossRate,
  ];

  for (const value of candidates) {
    const formatted = formatLeakageRate(value);
    if (formatted != null) {
      return formatted;
    }
  }

  return '-';
}

export function normalizeAreaLabelPoints(list = [], options = {}) {
  const { level = 1, metricLabel = '上月漏损率' } = options;

  return list
    .map((item, index) => {
      const center = resolveAreaCenter(item);
      const name = resolveAreaName(item) || `片区${index + 1}`;

      if (!center) {
        return null;
      }

      const [lng, lat] = center;

      return {
        id: String(item.id || item.code || item.partitionId || `${level}-${index}`),
        name,
        metricLabel,
        metricValue: resolveMetricValue(item),
        lngLat: [lng, lat],
      };
    })
    .filter(Boolean);
}
