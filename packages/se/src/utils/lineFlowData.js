const WFS_PATH = '/geoserver/zhsw/wfs';

/**
 * 将 GeoJSON FeatureCollection 转为 FlowLineLayer / LineFlowLayer 可用的 data。
 */
export function geoJsonToFlowData(geojson) {
  const features = Array.isArray(geojson?.features) ? geojson.features : [];
  const rows = [];

  features.forEach((feature, featureIndex) => {
    const geometry = feature?.geometry;
    if (!geometry?.coordinates) {
      return;
    }

    const properties = {
      ...(feature.properties || {}),
      id: feature.id ?? feature.properties?.id ?? feature.properties?.facilityId,
    };

    const pushLine = (coordinates, partIndex) => {
      if (!Array.isArray(coordinates) || coordinates.length < 2) {
        return;
      }

      const lngLats = coordinates
        .map((point) => {
          if (!Array.isArray(point) || point.length < 2) {
            return null;
          }
          return `${point[0]},${point[1]}`;
        })
        .filter(Boolean)
        .join(';');

      if (!lngLats) {
        return;
      }

      rows.push({
        ...properties,
        id:
          partIndex == null
            ? properties.id ?? `line_${featureIndex}`
            : `${properties.id ?? `line_${featureIndex}`}_${partIndex}`,
        geometryInfo: {
          coordType: 'wgs84',
          type: 'polyline',
          lngLats,
        },
      });
    };

    if (geometry.type === 'LineString') {
      pushLine(geometry.coordinates);
      return;
    }

    if (geometry.type === 'MultiLineString') {
      geometry.coordinates.forEach((line, partIndex) => pushLine(line, partIndex));
    }
  });

  return rows;
}

function resolveCqlFilter(params = {}) {
  return params.CQL_FILTER ?? params.cql_filter;
}

/**
 * 基于与 WMS 相同的 typeName / viewparams / cql_filter 构建 WFS 查询。
 * viewparams 由调用方注入（通常含 tenantId）。
 */
export function buildWfsQuery({ typeName, params = {} } = {}) {
  const query = {
    service: 'WFS',
    version: '1.0.0',
    request: 'GetFeature',
    typeName,
    outputFormat: 'application/json',
  };

  if (params.viewparams) {
    query.viewparams = params.viewparams;
  }

  const cqlFilter = resolveCqlFilter(params);
  if (cqlFilter) {
    query.CQL_FILTER = cqlFilter;
  }

  return query;
}

export function buildWfsUrl({ typeName, params = {} } = {}) {
  const query = buildWfsQuery({ typeName, params });
  const search = new URLSearchParams(query).toString();
  return `${WFS_PATH}?${search}`;
}

/**
 * 拉取 GeoServer WFS 矢量并转为流动线 data。
 * 使用原生 fetch，避免业务 http 拦截器要求 result===0。
 */
export async function fetchWfsFlowData({ typeName, params = {} } = {}) {
  if (!typeName) {
    return [];
  }

  try {
    const url = buildWfsUrl({ typeName, params });
    const response = await fetch(url, {
      method: 'GET',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      return [];
    }

    const geojson = await response.json();
    if (geojson?.type !== 'FeatureCollection' && !Array.isArray(geojson?.features)) {
      return [];
    }

    return geoJsonToFlowData(geojson);
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[lineFlowData] WFS fetch failed:', typeName, error);
    }
    return [];
  }
}
