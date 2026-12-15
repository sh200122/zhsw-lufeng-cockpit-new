import { Cartographic, GeographicTilingScheme, Rectangle } from 'cesium';
import {
  REGION_SHADOW_OFFSET,
  REGION_SHADOW_SCALE,
} from '../config';
import { expandBounds, loadImage, offsetBounds } from '../utils/cesiumHelpers';

const shadowCache = new Map();
const shadowMaskCache = new Map();

export function getRegionShadowBounds(regionBounds, options = {}) {
  const scale = options.regionShadowScale ?? REGION_SHADOW_SCALE;
  const offset = options.regionShadowOffset ?? REGION_SHADOW_OFFSET;
  return offsetBounds(expandBounds(regionBounds, scale), offset);
}

function pickShadowZoom(bounds, maxzoom = 16) {
  const lngSpan = bounds[2] - bounds[0];

  for (let zoom = Math.min(maxzoom, 13); zoom >= 8; zoom -= 1) {
    const tileSpan = 360 / 2 ** (zoom + 1);
    if (tileSpan <= lngSpan / 1.5) {
      return zoom;
    }
  }

  return Math.min(maxzoom, 10);
}

function resolveTileUrl(urlTemplate, zoom, x, y) {
  return urlTemplate
    .replace('{z}', String(zoom))
    .replace('{x}', String(x))
    .replace('{y}', String(y));
}

function getTileXYRange(bounds, zoom) {
  const scheme = new GeographicTilingScheme();
  const rect = Rectangle.fromDegrees(...bounds);
  const corners = [
    Cartographic.fromRadians(rect.west, rect.north),
    Cartographic.fromRadians(rect.east, rect.south),
    Cartographic.fromRadians(rect.west, rect.south),
    Cartographic.fromRadians(rect.east, rect.north),
  ];

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  corners.forEach((cartographic) => {
    const tile = scheme.positionToTileXY(cartographic, zoom);
    if (!tile) {
      return;
    }
    minX = Math.min(minX, tile.x);
    minY = Math.min(minY, tile.y);
    maxX = Math.max(maxX, tile.x);
    maxY = Math.max(maxY, tile.y);
  });

  if (!Number.isFinite(minX)) {
    return null;
  }

  return { minX, minY, maxX, maxY };
}

async function stitchRegionTiles(urlTemplate, bounds, zoom) {
  const tileRange = getTileXYRange(bounds, zoom);
  if (!tileRange) {
    return null;
  }

  const { minX, minY, maxX, maxY } = tileRange;
  const tileSize = 256;
  const cols = maxX - minX + 1;
  const rows = maxY - minY + 1;
  const canvas = document.createElement('canvas');
  canvas.width = cols * tileSize;
  canvas.height = rows * tileSize;
  const ctx = canvas.getContext('2d');

  const tasks = [];
  for (let x = minX; x <= maxX; x += 1) {
    for (let y = minY; y <= maxY; y += 1) {
      tasks.push(
        loadImage(resolveTileUrl(urlTemplate, zoom, x, y))
          .then((img) => {
            ctx.drawImage(img, (x - minX) * tileSize, (y - minY) * tileSize);
          })
          .catch(() => undefined),
      );
    }
  }

  await Promise.all(tasks);

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const hasPixels = imageData.data.some((value, index) => index % 4 === 3 && value > 0);
  if (!hasPixels) {
    return null;
  }

  return canvas;
}

function sharpenShadowAlpha(canvas, threshold = 48) {
  const ctx = canvas.getContext('2d');
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const { data } = imageData;

  for (let i = 0; i < data.length; i += 4) {
    const alpha = data[i + 3];
    const sharpAlpha = alpha > threshold ? 255 : 0;
    data[i] = 255;
    data[i + 1] = 255;
    data[i + 2] = 255;
    data[i + 3] = sharpAlpha;
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

function renderShadowMask(sourceCanvas) {
  const mask = document.createElement('canvas');
  mask.width = sourceCanvas.width;
  mask.height = sourceCanvas.height;
  const ctx = mask.getContext('2d');

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(sourceCanvas, 0, 0);

  return sharpenShadowAlpha(mask);
}

function tintShadowMask(maskCanvas, color = '#308cdc') {
  const shadow = document.createElement('canvas');
  shadow.width = maskCanvas.width;
  shadow.height = maskCanvas.height;
  const ctx = shadow.getContext('2d');

  ctx.drawImage(maskCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, shadow.width, shadow.height);

  return shadow;
}

async function getRegionShadowMask(urlTemplate, bounds, options = {}) {
  const cacheKey = `${urlTemplate}|${bounds.join(',')}|${options.maxzoom ?? 16}|sharp`;
  if (shadowMaskCache.has(cacheKey)) {
    return shadowMaskCache.get(cacheKey);
  }

  const zoom = pickShadowZoom(bounds, options.maxzoom ?? 16);
  const sourceCanvas = await stitchRegionTiles(urlTemplate, bounds, zoom);
  if (!sourceCanvas) {
    return null;
  }

  const maskCanvas = renderShadowMask(sourceCanvas);
  shadowMaskCache.set(cacheKey, maskCanvas);
  return maskCanvas;
}

/** 拼接禄丰瓦片并生成指定颜色的锐边阴影贴图 */
export async function createRegionShadowDataUrl(urlTemplate, bounds, options = {}) {
  const color = options.color ?? '#308cdc';
  const cacheKey = `${urlTemplate}|${bounds.join(',')}|${options.maxzoom ?? 16}|${color}`;
  if (shadowCache.has(cacheKey)) {
    return shadowCache.get(cacheKey);
  }

  const maskCanvas = await getRegionShadowMask(urlTemplate, bounds, options);
  if (!maskCanvas) {
    return null;
  }

  const shadowCanvas = tintShadowMask(maskCanvas, color);
  const dataUrl = shadowCanvas.toDataURL('image/png');
  shadowCache.set(cacheKey, dataUrl);
  return dataUrl;
}

/** 对静态阴影贴图按颜色重着色 */
export async function tintRegionShadowImageUrl(imageUrl, color = '#308cdc') {
  const cacheKey = `${imageUrl}|${color}`;
  if (shadowCache.has(cacheKey)) {
    return shadowCache.get(cacheKey);
  }

  const img = await loadImage(imageUrl);
  const mask = document.createElement('canvas');
  mask.width = img.width;
  mask.height = img.height;
  const ctx = mask.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0);
  sharpenShadowAlpha(mask);

  const shadowCanvas = tintShadowMask(mask, color);
  const dataUrl = shadowCanvas.toDataURL('image/png');
  shadowCache.set(cacheKey, dataUrl);
  return dataUrl;
}
