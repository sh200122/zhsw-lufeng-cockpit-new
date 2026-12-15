const metaCache = new Map();

export async function fetchRegionTileMeta(metaUrl) {
  if (!metaUrl) {
    throw new Error('region tile meta url is required');
  }

  if (metaCache.has(metaUrl)) {
    return metaCache.get(metaUrl);
  }

  const response = await fetch(metaUrl);
  if (!response.ok) {
    throw new Error(`fetch region tile meta failed: ${response.status}`);
  }

  const meta = await response.json();
  metaCache.set(metaUrl, meta);
  return meta;
}

export function getRegionTileBaseUrl(metaUrl) {
  return metaUrl.replace(/\/meta\.json(?:\?.*)?$/i, '/');
}

export function metaBoundsToArray(bounds) {
  if (!bounds) {
    return null;
  }

  const { west, south, east, north } = bounds;
  return [west, south, east, north];
}

export function getTileUrlTemplate(baseUrl, contentType = 'image/png') {
  const ext = (contentType || 'image/png').split('/')[1] || 'png';
  const normalized = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalized}{z}/{x}/{y}.${ext}`;
}

export function resolveRegionTileConfig(meta, metaUrl) {
  const bounds = metaBoundsToArray(meta.latLonBounds || meta.bounds);
  const baseUrl = getRegionTileBaseUrl(metaUrl);

  return {
    bounds,
    urlTemplate: getTileUrlTemplate(baseUrl, meta.contentType),
    minzoom: meta.minzoom ?? 0,
    maxzoom: meta.maxzoom ?? 16,
  };
}
