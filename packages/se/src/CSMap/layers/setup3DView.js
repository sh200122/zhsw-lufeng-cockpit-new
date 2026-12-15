import mapBgImg from '../assets/mapBg.png';
import {
  CAMERA_3D,
  DEFAULT_CENTER,
  LAYER_KEY,
  MAP_BG_ASPECT,
  REGION_ROTATION,
  REGION_SHADOW_ALPHA,
  REGION_SHADOW_LAYERS,
  REGION_TILE_META_URL,
  TERRAIN_BOUNDS,
} from '../config';
import {
  fetchRegionTileMeta,
  resolveRegionTileConfig,
} from '../service/regionTile';
import {
  createRegionShadowDataUrl,
  getRegionShadowBounds,
  tintRegionShadowImageUrl,
} from '../service/regionShadow';
import {
  addRegionTileImagery,
  addSingleTileImagery,
  computeBoundsWithAspect,
  fitViewToBounds,
  flyIntroPushIn,
  flyTo3D,
  getMapBgBounds,
  hideBaseImagery,
  resolveRotatedImageUrl,
  showBaseImagery,
} from '../utils/cesiumHelpers';
import { addRotatingRingLayer, removeRotatingRingLayer } from './rotatingRingLayer';

const layerCache = new WeakMap();

async function resolveRegionImagery(options) {
  const regionTileMetaUrl = options.regionTileMetaUrl ?? REGION_TILE_META_URL;

  if (!regionTileMetaUrl) {
    throw new Error('[CSMap] regionTileMetaUrl is required');
  }

  const meta = await fetchRegionTileMeta(regionTileMetaUrl);
  const tileConfig = resolveRegionTileConfig(meta, regionTileMetaUrl);

  if (!tileConfig.bounds) {
    throw new Error('[CSMap] region tile meta has no bounds');
  }

  return {
    bounds: options.regionBounds || tileConfig.bounds,
    tile: tileConfig,
  };
}

function resolveShadowLayers(options) {
  if (Array.isArray(options.regionShadowLayers) && options.regionShadowLayers.length > 0) {
    return options.regionShadowLayers;
  }
  return REGION_SHADOW_LAYERS;
}

async function addRegionShadowLayers(viewer, { regionImagery, regionBounds, zIndex, options }) {
  const shadowLayers = resolveShadowLayers(options);
  const layers = [];
  let nextZIndex = zIndex;

  for (const layerConfig of shadowLayers) {
    const shadowDataUrl = await createRegionShadowDataUrl(
      regionImagery.tile.urlTemplate,
      regionBounds,
      {
        maxzoom: regionImagery.tile.maxzoom,
        color: layerConfig.color,
      },
    );

    if (!shadowDataUrl) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn('[CSMap] region shadow generation failed, skip shadow layers');
      }
      return { layers, nextZIndex };
    }

    const shadowBounds = getRegionShadowBounds(regionBounds, {
      regionShadowScale: layerConfig.scale,
      regionShadowOffset: layerConfig.offset,
    });

    layers.push(
      addSingleTileImagery(viewer, {
        url: shadowDataUrl,
        bounds: shadowBounds,
        alpha: layerConfig.alpha ?? options.regionShadowAlpha ?? REGION_SHADOW_ALPHA,
        zIndex: nextZIndex,
        key: LAYER_KEY,
      }),
    );
    nextZIndex += 1;
  }

  return { layers, nextZIndex };
}

async function mount3DImageryLayers(viewer, options, ctx) {
  const {
    center,
    bgUrl,
    mapBgBounds,
    regionBounds,
    regionImagery,
    enableRegionShadow,
    rotatingRing,
  } = ctx;
  const layers = [];
  let zIndex = 1;

  layers.push(
    addSingleTileImagery(viewer, {
      url: bgUrl,
      bounds: mapBgBounds,
      alpha: 1,
      zIndex: 0,
      key: LAYER_KEY,
    }),
  );

  if (options.terrainUrl) {
    layers.push(
      addSingleTileImagery(viewer, {
        url: options.terrainUrl,
        bounds: options.terrainRingBounds || regionBounds,
        alpha: options.terrainAlpha ?? 0.6,
        zIndex,
        key: LAYER_KEY,
      }),
    );
    zIndex += 1;
  }

  if (options.regionShadowUrl) {
    const regionRotation = options.regionRotation ?? REGION_ROTATION;
    const regionShadowUrl = await resolveRotatedImageUrl(options.regionShadowUrl, regionRotation);
    const shadowLayers = resolveShadowLayers(options);

    for (const layerConfig of shadowLayers) {
      const shadowBounds = getRegionShadowBounds(regionBounds, {
        regionShadowScale: layerConfig.scale,
        regionShadowOffset: layerConfig.offset,
      });
      const shadowUrl = layerConfig.color
        ? await tintRegionShadowImageUrl(regionShadowUrl, layerConfig.color)
        : regionShadowUrl;

      layers.push(
        addSingleTileImagery(viewer, {
          url: shadowUrl,
          bounds: shadowBounds,
          alpha: layerConfig.alpha ?? options.regionShadowAlpha ?? REGION_SHADOW_ALPHA,
          zIndex,
          key: LAYER_KEY,
        }),
      );
      zIndex += 1;
    }
  } else if (enableRegionShadow && !options.lufengLayerUrl) {
    const { layers: shadowLayers, nextZIndex } = await addRegionShadowLayers(viewer, {
      regionImagery,
      regionBounds,
      zIndex,
      options,
    });
    if (shadowLayers.length > 0) {
      layers.push(...shadowLayers);
      zIndex = nextZIndex;
    }
  }

  if (options.lufengLayerUrl) {
    layers.push(
      addSingleTileImagery(viewer, {
        url: options.lufengLayerUrl,
        bounds: regionBounds,
        alpha: 1,
        zIndex,
        key: LAYER_KEY,
      }),
    );
  } else {
    const { tile } = regionImagery;
    layers.push(
      addRegionTileImagery(viewer, {
        urlTemplate: tile.urlTemplate,
        bounds: regionBounds,
        minzoom: tile.minzoom,
        maxzoom: tile.maxzoom,
        alpha: 1,
        zIndex,
        key: LAYER_KEY,
      }),
    );
  }

  layerCache.set(viewer, layers);

  addRotatingRingLayer(viewer, {
    center,
    bounds: regionBounds,
    ...rotatingRing,
  });

  return layers;
}

/**
 * 进入 3D 伪地形模式：隐藏底图，叠加背景与禄丰瓦片影像
 */
export async function setup3DView(viewer, options = {}) {
  if (!viewer) {
    return () => {};
  }

  const center = options.center || DEFAULT_CENTER;
  const introDuration = options.introDuration ?? 0;
  const hasIntroFly = introDuration > 0;

  if (!hasIntroFly) {
    hideBaseImagery(viewer);
  }

  const terrainBounds = options.terrainBounds || TERRAIN_BOUNDS;
  const aspectTerrainBounds = computeBoundsWithAspect(terrainBounds, MAP_BG_ASPECT);
  const regionImagery = await resolveRegionImagery(options);
  const regionBounds = regionImagery.bounds;
  const bgUrl = options.bgUrl || mapBgImg;
  const enableRegionShadow = options.regionShadow !== false;

  const cameraOptions = {
    ...CAMERA_3D,
    ...options.camera,
  };
  const mapBgBounds = getMapBgBounds(aspectTerrainBounds, {
    aspect: MAP_BG_ASPECT,
    pitch: cameraOptions.pitch,
  });
  const layerCtx = {
    center,
    bgUrl,
    mapBgBounds,
    regionBounds,
    regionImagery,
    enableRegionShadow,
    rotatingRing: options.rotatingRing,
  };

  if (!hasIntroFly) {
    await mount3DImageryLayers(viewer, options, layerCtx);
  }

  viewer.viewMode = '3D';

  const fitBounds = options.fitBounds ?? true;
  const viewBounds = options.viewBounds || aspectTerrainBounds;
  const flyDuration = hasIntroFly ? introDuration : cameraOptions.duration || 0;

  if (hasIntroFly) {
    await mount3DImageryLayers(viewer, options, layerCtx);
    hideBaseImagery(viewer);
  }

  if (fitBounds) {
    if (hasIntroFly) {
      await flyIntroPushIn(viewer, viewBounds, {
        ...(options.introCamera || cameraOptions),
        endCamera: options.introEndCamera || cameraOptions,
        duration: flyDuration,
        startRange: options.introStartRange,
        screenOffsetY: options.introScreenOffsetY,
        endScreenOffsetY: options.introEndScreenOffsetY,
      });
    } else {
      await fitViewToBounds(viewer, viewBounds, {
        ...cameraOptions,
        duration: flyDuration,
      });
    }
  } else {
    await flyTo3D(viewer, center, {
      ...cameraOptions,
      duration: flyDuration,
    });
  }

  if (options.disableZoom !== false) {
    viewer.scene.screenSpaceCameraController.enableZoom = false;
  }

  return () => teardown3DView(viewer);
}

export function teardown3DView(viewer) {
  if (!viewer) {
    return;
  }

  const layers = layerCache.get(viewer) || [];
  layers.forEach((layer) => {
    viewer.scene.imageryLayers.remove(layer);
  });
  layerCache.delete(viewer);
  removeRotatingRingLayer(viewer);

  viewer.scene.screenSpaceCameraController.enableZoom = true;
  viewer.viewMode = '2D';
  showBaseImagery(viewer);
}
