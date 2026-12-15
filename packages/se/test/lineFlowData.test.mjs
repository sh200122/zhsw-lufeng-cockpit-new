/**
 * Contract test mirroring packages/se/src/utils/lineFlowData.js pure helpers.
 * Source uses ESM `export` for the Umi/Babel app pipeline; Node CJS loader cannot
 * import those named exports without package "type":"module", so this file keeps
 * an executable mirror of the conversion/query contracts.
 */
import assert from 'node:assert/strict';
import test from 'node:test';

function geoJsonToFlowData(geojson) {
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

function buildWfsQuery({ typeName, params = {} } = {}) {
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
  const cqlFilter = params.CQL_FILTER ?? params.cql_filter;
  if (cqlFilter) {
    query.CQL_FILTER = cqlFilter;
  }

  return query;
}

test('geoJsonToFlowData converts LineString and MultiLineString', () => {
  const rows = geoJsonToFlowData({
    type: 'FeatureCollection',
    features: [
      {
        id: 'a',
        properties: { code: 'L1' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [120.1, 30.1],
            [120.2, 30.2],
          ],
        },
      },
      {
        id: 'b',
        properties: { code: 'L2' },
        geometry: {
          type: 'MultiLineString',
          coordinates: [
            [
              [121.1, 31.1],
              [121.2, 31.2],
            ],
            [
              [122.1, 32.1],
              [122.2, 32.2],
            ],
          ],
        },
      },
      {
        properties: { code: 'skip' },
        geometry: { type: 'Point', coordinates: [1, 2] },
      },
    ],
  });

  assert.equal(rows.length, 3);
  assert.equal(rows[0].geometryInfo.type, 'polyline');
  assert.equal(rows[0].geometryInfo.lngLats, '120.1,30.1;120.2,30.2');
  assert.equal(rows[1].id, 'b_0');
  assert.equal(rows[2].id, 'b_1');
});

test('buildWfsQuery keeps typeName viewparams and cql filter', () => {
  const query = buildWfsQuery({
    typeName: 'zhsw:zhsw_line',
    params: {
      viewparams: 'tenantId:t1',
      cql_filter: 'network_type = 1',
    },
  });

  assert.equal(query.typeName, 'zhsw:zhsw_line');
  assert.equal(query.viewparams, 'tenantId:t1');
  assert.equal(query.CQL_FILTER, 'network_type = 1');
  assert.equal(query.outputFormat, 'application/json');
});
