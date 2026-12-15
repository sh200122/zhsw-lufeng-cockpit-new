import {
  isMainControlLayer,
  isPressureLayer,
  normalizeMonitorPoint,
} from '../../CSMap/utils/pressureMonitor';
import {
  isWaterPlantLayer,
  normalizeWaterPlantPoint,
} from '../../CSMap/utils/waterPlant';

function isPointLabelLayer(layer, layerMeta = layer) {
  return (
    isWaterPlantLayer(layer, layerMeta) ||
    isPressureLayer(layer, layerMeta) ||
    isMainControlLayer(layer, layerMeta)
  );
}

function collectLabelLayerKeys(layerConfigs = []) {
  const keys = new Set();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      if (!item || typeof item !== 'object') {
        return;
      }

      if (isPointLabelLayer(item, item)) {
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

function collectLayerColorMap(layerConfigs = []) {
  const colorMap = new Map();

  function walk(items) {
    if (!Array.isArray(items)) {
      return;
    }

    items.forEach((item) => {
      if (!item || typeof item !== 'object') {
        return;
      }

      const color = item.styleOption?.color;
      if (color && isPointLabelLayer(item, item)) {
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

function matchesLabelRuntimeLayer(layer, layerKeys) {
  if (!layer || layer.getVisible?.() === false || layer.show === false) {
    return false;
  }

  const candidates = [
    layer.id,
    layer.key,
    layer.code,
    layer.name,
    layer._options?.id,
    layer._options?.key,
    layer._options?.code,
    layer._options?.name,
  ]
    .filter(Boolean)
    .map((value) => [String(value), String(value).toUpperCase(), String(value).toLowerCase()])
    .flat();

  if (layerKeys.size) {
    return candidates.some((value) => layerKeys.has(value));
  }

  return isPointLabelLayer(layer, layer._options || {});
}

function flattenLayers(items = []) {
  return items.flatMap((item) => {
    if (Array.isArray(item)) {
      return flattenLayers(item);
    }
    return item ? [item] : [];
  });
}

function resolveRuntimeFeatureLayers(map) {
  return flattenLayers(map?.layers?.getFeatureLayers?.() || [])
    .map((item) => {
      if (typeof item === 'string') {
        return map.getLayerByKey(item);
      }

      if (item && typeof item === 'object') {
        const layerIdentifier = item.key || item.id || item.code || item.name;
        const runtimeLayer = layerIdentifier ? map.getLayerByKey(layerIdentifier) : null;
        if (runtimeLayer) {
          return runtimeLayer;
        }
        return item.getFeatures || item.getSource || item.data || item.geoJsonData ? item : null;
      }

      return null;
    })
    .filter(Boolean);
}

function collectOlLayerFeatures(layer) {
  const source = layer?.getSource?.();
  const getFeatures =
    layer?.getFeatures?.bind(layer) ||
    source?.getFeatures?.bind(source);

  if (!getFeatures) {
    return [];
  }

  function normalizeFeatureValues(feature) {
    const values = feature.getProperties?.() || {};
    const coordinates = feature.getGeometry?.()?.getCoordinates?.();

    if (
      !Array.isArray(coordinates) ||
      coordinates.length < 2 ||
      typeof coordinates[0] !== 'number' ||
      typeof coordinates[1] !== 'number'
    ) {
      return values;
    }

    return {
      ...values,
      geometry: {
        ...(values.geometry && typeof values.geometry === 'object' ? values.geometry : {}),
        coordinates,
      },
    };
  }

  const features = getFeatures();
  const featureList = Array.isArray(features)
    ? features
    : Array.isArray(features?.getArray?.())
      ? features.getArray()
      : [];

  return featureList
    .filter((feature) => feature.show !== false)
    .flatMap((feature) => {
      const cluster = feature.get?.('features');
      if (Array.isArray(cluster) && cluster.length > 1) {
        return cluster
          .filter((childFeature) => childFeature?.show !== false)
          .map(normalizeFeatureValues);
      }

      const targetFeature = Array.isArray(cluster) && cluster.length === 1 ? cluster[0] : feature;
      return normalizeFeatureValues(targetFeature);
    })
    .filter(Boolean);
}

function collectLayerItems(layer) {
  if (Array.isArray(layer?.data) && layer.data.length) {
    return layer.data.filter((item) => item?.show !== false);
  }

  const features = layer?.geoJsonData?.features;
  if (Array.isArray(features)) {
    return features
      .map((feature) => ({
        ...(feature.properties || feature),
        geometry: feature.properties?.geometry || feature.geometry,
      }))
      .filter((item) => item?.show !== false);
  }

  return collectOlLayerFeatures(layer);
}

function normalizeFacilityPointLabel(item, index, layer, layerColorMap) {
  if (isWaterPlantLayer(layer, layer._options || {})) {
    return normalizeWaterPlantPoint(item, index, layer, layerColorMap);
  }

  return normalizeMonitorPoint(item, index, layer, layerColorMap);
}

export function collectFacilityPointLabels(map, options = {}) {
  const { layerConfigs = [] } = options;

  if (!map?.layers?.getFeatureLayers || !map.getLayerByKey) {
    return [];
  }

  const layerKeys = collectLabelLayerKeys(layerConfigs);
  const layerColorMap = collectLayerColorMap(layerConfigs);
  const runtimeLayers = resolveRuntimeFeatureLayers(map);
  const pointMap = new Map();

  runtimeLayers.forEach((layer) => {
    if (!matchesLabelRuntimeLayer(layer, layerKeys)) {
      return;
    }

    collectLayerItems(layer).forEach((item, index) => {
      const point = normalizeFacilityPointLabel(item, index, layer, layerColorMap);
      if (!point) {
        return;
      }

      const fallbackDataKey =
        point.data && typeof point.data === 'object'
          ? String(point.data.id ?? point.data.code ?? point.data.key ?? point.data.name ?? index)
          : String(point.data);
      const layerIdentity = String(
        layer?.key ||
          layer?.id ||
          layer?.code ||
          layer?._options?.key ||
          layer?._options?.id ||
          layer?._options?.code ||
          layer?._options?.name ||
          'label',
      );
      const coordinateKey = Array.isArray(point.data)
        ? `${point.data[0]},${point.data[1]}`
        : fallbackDataKey;
      const dedupeKey =
        point.id != null
          ? `${layerIdentity}-${String(point.id)}-${coordinateKey}`
          : `${layerIdentity}-${index}-${fallbackDataKey}`;
      if (!pointMap.has(dedupeKey)) {
        pointMap.set(dedupeKey, point);
      }
    });
  });

  return Array.from(pointMap.values());
}
