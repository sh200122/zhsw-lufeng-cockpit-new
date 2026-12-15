import {
  BoundingSphere,
  Cartesian2,
  Cartesian3,
  Cartographic,
  GeographicTilingScheme,
  HeadingPitchRange,
  Math as CesiumMath,
  Matrix4,
  Rectangle,
  SceneTransforms,
  SingleTileImageryProvider,
  ImageryLayer,
  UrlTemplateImageryProvider,
} from 'cesium';

export function computeCircle(radius) {
  const positions = [];
  for (let i = 0; i < 360; i++) {
    const radians = CesiumMath.toRadians(i);
    positions.push(new Cartesian2(radius * Math.cos(radians), radius * Math.sin(radians)));
  }
  return positions;
}

export function addSingleTileImagery(viewer, { url, bounds, alpha = 1, zIndex = 0, key }) {
  const layer = new ImageryLayer(
    new SingleTileImageryProvider({
      url,
      rectangle: Rectangle.fromDegrees(...bounds),
    }),
  );
  layer.alpha = alpha;
  layer.zIndex = zIndex;
  if (key) {
    layer.key = key;
  }
  viewer.scene.imageryLayers.add(layer, zIndex);
  return layer;
}

export function addRegionTileImagery(
  viewer,
  {
    urlTemplate,
    bounds,
    minzoom = 0,
    maxzoom = 16,
    alpha = 1,
    brightness = 1,
    zIndex = 0,
    key,
  },
) {
  const [west, south, east, north] = bounds;
  const layer = new ImageryLayer(
    new UrlTemplateImageryProvider({
      url: urlTemplate,
      rectangle: Rectangle.fromDegrees(west, south, east, north),
      minimumLevel: minzoom,
      maximumLevel: maxzoom,
      tilingScheme: new GeographicTilingScheme(),
    }),
  );
  layer.alpha = alpha;
  layer.brightness = brightness;
  layer.zIndex = zIndex;
  if (key) {
    layer.key = key;
  }
  viewer.scene.imageryLayers.add(layer, zIndex);
  return layer;
}

export function offsetBounds(bounds, [dlng, dlat]) {
  const [west, south, east, north] = bounds;
  return [west + dlng, south + dlat, east + dlng, north + dlat];
}

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

const rotatedImageCache = new Map();

/** 将贴图按角度旋转后返回 data URL（Cesium 矩形贴图本身不支持 rotation） */
export function rotateImageToDataUrl(img, degrees) {
  if (!degrees) {
    return img.src;
  }

  const cacheKey = `${img.src}|${degrees}`;
  if (rotatedImageCache.has(cacheKey)) {
    return rotatedImageCache.get(cacheKey);
  }

  const rad = CesiumMath.toRadians(degrees);
  const sin = Math.abs(Math.sin(rad));
  const cos = Math.abs(Math.cos(rad));
  const { width, height } = img;
  const canvas = document.createElement('canvas');
  canvas.width = width * cos + height * sin;
  canvas.height = width * sin + height * cos;
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(rad);
  ctx.drawImage(img, -width / 2, -height / 2);
  const dataUrl = canvas.toDataURL('image/png');
  rotatedImageCache.set(cacheKey, dataUrl);
  return dataUrl;
}

export async function resolveRotatedImageUrl(url, rotation = 0) {
  if (!rotation) {
    return url;
  }
  const img = await loadImage(url);
  return rotateImageToDataUrl(img, rotation);
}

export function hideBaseImagery(viewer) {
  viewer.imageryLayers._layers.forEach((layer) => {
    const providerName = layer.imageryProvider?.constructor?.name || '';
    if (providerName.includes('Tdt') || providerName.includes('Amap') || providerName.includes('Baidu')) {
      layer.show = false;
    } else if (!layer.key) {
      layer.show = false;
    }
  });
}

export function showBaseImagery(viewer) {
  viewer.imageryLayers._layers.forEach((layer) => {
    const providerName = layer.imageryProvider?.constructor?.name || '';
    if (providerName.includes('Tdt') || providerName.includes('Amap') || providerName.includes('Baidu')) {
      layer.show = true;
    } else if (!layer.key) {
      layer.show = true;
    }
  });
}

export function padBounds(bounds, padding = 1.12) {
  const [west, south, east, north] = bounds;
  const centerLng = (west + east) / 2;
  const centerLat = (south + north) / 2;
  const halfLng = ((east - west) / 2) * padding;
  const halfLat = ((north - south) / 2) * padding;

  return [centerLng - halfLng, centerLat - halfLat, centerLng + halfLng, centerLat + halfLat];
}

/** 使地理范围宽高比与贴图一致，避免非等比拉伸 */
export function computeBoundsWithAspect(bounds, aspect) {
  const [west, south, east, north] = bounds;
  const centerLng = (west + east) / 2;
  const centerLat = (south + north) / 2;
  const latRad = CesiumMath.toRadians(centerLat);
  let halfLng = (east - west) / 2;
  let halfLat = (north - south) / 2;
  const geoAspect = ((halfLng * 2) * Math.cos(latRad)) / (halfLat * 2);

  if (geoAspect > aspect) {
    halfLat = (halfLng * Math.cos(latRad)) / aspect;
  } else {
    halfLng = (halfLat * aspect) / Math.cos(latRad);
  }

  return [centerLng - halfLng, centerLat - halfLat, centerLng + halfLng, centerLat + halfLat];
}

export function expandBounds(bounds, factor = 1.2) {
  const [west, south, east, north] = bounds;
  const centerLng = (west + east) / 2;
  const centerLat = (south + north) / 2;
  const halfLng = ((east - west) / 2) * factor;
  const halfLat = ((north - south) / 2) * factor;

  return [centerLng - halfLng, centerLat - halfLat, centerLng + halfLng, centerLat + halfLat];
}

/** 俯仰角下视锥会超出矩形贴图，背景层需额外外扩避免边缘 CLAMP 拉伸 */
export function getMapBgBounds(terrainBounds, options = {}) {
  const { aspect = 8 / 3, pitch = -45, margin = 1.38 } = options;
  const pitchRad = Math.abs(CesiumMath.toRadians(pitch));
  const pitchFactor = 1 + (1 - Math.sin(pitchRad)) * 0.22;

  return expandBounds(computeBoundsWithAspect(terrainBounds, aspect), margin * pitchFactor);
}

function estimateCameraHeight(viewer, bounds, pitch) {
  const [west, south, east, north] = bounds;
  const canvas = viewer.scene?.canvas;
  const aspect =
    canvas?.clientWidth > 0 && canvas?.clientHeight > 0
      ? canvas.clientWidth / canvas.clientHeight
      : 16 / 9;

  const latMid = (south + north) / 2;
  const latRad = CesiumMath.toRadians(latMid);
  const widthM = Math.abs(east - west) * 111320 * Math.cos(latRad);
  const heightM = Math.abs(north - south) * 110540;

  const { frustum } = viewer.camera;
  let fovy = frustum.fovy;
  if (fovy == null && frustum.fov != null) {
    fovy = frustum.aspectRatio >= 1 ? frustum.fov : frustum.fov / frustum.aspectRatio;
  }
  if (!fovy) {
    fovy = CesiumMath.toRadians(60);
  }

  const pitchRad = Math.abs(CesiumMath.toRadians(pitch));
  const tiltFactor = Math.max(Math.sin(Math.abs(pitchRad)), 0.3);

  const heightForV = (heightM * 0.5) / Math.tan(fovy * 0.5) / tiltFactor;
  const fovx = 2 * Math.atan(Math.tan(fovy * 0.5) * aspect);
  const heightForH = (widthM * 0.5) / Math.tan(fovx * 0.5) / tiltFactor;

  return Math.max(heightForV, heightForH);
}

/** 当前相机离地高度（米） */
export function resolveCameraHeight(viewer) {
  if (!viewer?.camera?.position) {
    return Infinity;
  }

  return Cartographic.fromCartesian(viewer.camera.position).height;
}

function resolveBoundsCameraView(viewer, bounds, options = {}) {
  const {
    pitch = -45,
    heading = 0,
    padding = 0.92,
    centerOffset = [0, 0],
    rangeScale = 1,
  } = options;

  const padded = padBounds(bounds, padding);
  const centerLng = (padded[0] + padded[2]) / 2 + (centerOffset[0] || 0);
  const centerLat = (padded[1] + padded[3]) / 2 + (centerOffset[1] || 0);
  const range = estimateCameraHeight(viewer, padded, pitch) * (rangeScale || 1);
  const center = Cartesian3.fromDegrees(centerLng, centerLat);

  return {
    center,
    range,
    heading,
    pitch,
  };
}

function applyPointScreenOffset(viewer, center, screenOffsetY) {
  if (!viewer?.scene || !screenOffsetY || !center) {
    return;
  }

  const cartographic = Cartographic.fromCartesian(center);
  shiftCameraForPointScreenOffset(
    viewer,
    CesiumMath.toDegrees(cartographic.longitude),
    CesiumMath.toDegrees(cartographic.latitude),
    screenOffsetY,
  );
}

function applyCameraLookAtRange(viewer, center, heading, pitch, range, screenOffsetY = 0) {
  viewer.camera.lookAt(
    center,
    new HeadingPitchRange(
      CesiumMath.toRadians(heading),
      CesiumMath.toRadians(pitch),
      range,
    ),
  );

  if (screenOffsetY) {
    applyPointScreenOffset(viewer, center, screenOffsetY);
  }
}

function releaseCameraLookAt(viewer) {
  viewer.camera.lookAtTransform(Matrix4.IDENTITY);
}

/** 按 HeadingPitchRange 瞬间定位到范围视角（与 fitViewToBounds 终态一致） */
export function snapCameraToBoundsOffset(viewer, bounds, options = {}) {
  const { range: rangeOverride, screenOffsetY = 0, endCamera, ...viewOptions } = options;
  const cameraOptions = endCamera ? { ...endCamera, ...viewOptions } : viewOptions;
  const view = resolveBoundsCameraView(viewer, bounds, cameraOptions);
  const range = rangeOverride ?? view.range;
  const heading = viewOptions.heading ?? view.heading;
  const pitch = viewOptions.pitch ?? view.pitch;

  applyCameraLookAtRange(viewer, view.center, heading, pitch, range, screenOffsetY);
  releaseCameraLookAt(viewer);
}

/**
 * 入场镜头推进：lookAt + 对数插值 range，沿视线直线拉近，不走 flyTo 绕地球弧线
 */
export function flyIntroPushIn(viewer, bounds, options = {}) {
  const {
    duration = 5,
    startRange = 30500000,
    screenOffsetY = 0,
    endScreenOffsetY = 0,
    endCamera,
    ...viewOptions
  } = options;

  const endCameraOptions = endCamera ? { ...endCamera, ...viewOptions } : viewOptions;
  const endView = resolveBoundsCameraView(viewer, bounds, endCameraOptions);
  const endRange = endView.range;
  const heading = viewOptions.heading ?? endView.heading;
  const pitch = viewOptions.pitch ?? endView.pitch;
  const center = endView.center;

  applyCameraLookAtRange(viewer, center, heading, pitch, startRange, screenOffsetY);

  if (duration <= 0) {
    applyCameraLookAtRange(viewer, center, heading, pitch, endRange, endScreenOffsetY);
    releaseCameraLookAt(viewer);
    return Promise.resolve();
  }

  const startTime = performance.now();
  const durationMs = duration * 1000;
  const rangeRatio = endRange / startRange;

  return new Promise((resolve) => {
    const onPostRender = () => {
      const progress = Math.min((performance.now() - startTime) / durationMs, 1);
      const eased = 1 - (1 - progress) ** 3;
      const range = startRange * rangeRatio ** eased;
      const offsetY = screenOffsetY + (endScreenOffsetY - screenOffsetY) * eased;

      applyCameraLookAtRange(viewer, center, heading, pitch, range, offsetY);

      if (progress >= 1) {
        viewer.scene.postRender.removeEventListener(onPostRender);
        applyCameraLookAtRange(viewer, center, heading, pitch, endRange, endScreenOffsetY);
        releaseCameraLookAt(viewer);
        resolve();
      }
    };

    viewer.scene.postRender.addEventListener(onPostRender);
  });
}

/** 按地理范围适配当前视口，使贴图完整落在页面容器内 */
export function fitViewToBounds(viewer, bounds, options = {}) {
  const {
    pitch = -45,
    heading = 0,
    padding = 0.92,
    duration = 0,
    centerOffset = [0, 0],
    rangeScale = 1,
  } = options;

  const view = resolveBoundsCameraView(viewer, bounds, {
    pitch,
    heading,
    padding,
    centerOffset,
    rangeScale,
  });
  const { center, range } = view;
  const offset = new HeadingPitchRange(
    CesiumMath.toRadians(heading),
    CesiumMath.toRadians(pitch),
    range,
  );

  if (typeof viewer.camera.flyToBoundingSphere === 'function') {
    if (duration <= 0) {
      viewer.camera.flyToBoundingSphere(new BoundingSphere(center, 1), {
        offset,
        duration: 0,
      });
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      viewer.camera.flyToBoundingSphere(new BoundingSphere(center, 1), {
        offset,
        duration,
        complete: () => resolve(),
        cancel: () => resolve(),
      });
    });
  }

  return flyTo3D(
    viewer,
    [
      CesiumMath.toDegrees(Cartographic.fromCartesian(center).longitude),
      CesiumMath.toDegrees(Cartographic.fromCartesian(center).latitude),
      range,
    ],
    {
      pitch,
      heading,
      height: range,
      duration,
    },
  );
}

export function flyTo3D(viewer, center, options = {}) {
  const [lng, lat, alt] = center;
  const {
    pitch = -40,
    heading = 0,
    height = alt ?? 55000,
    duration = 1.2,
  } = options;

  const orientation = {
    heading: CesiumMath.toRadians(heading),
    pitch: CesiumMath.toRadians(pitch),
    roll: 0,
  };

  if (duration <= 0) {
    viewer.camera.setView({
      destination: Cartesian3.fromDegrees(lng, lat, height),
      orientation,
    });
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    viewer.camera.flyTo({
      destination: Cartesian3.fromDegrees(lng, lat, height),
      orientation,
      duration,
      complete: () => resolve(),
      cancel: () => resolve(),
    });
  });
}

/** 保存当前相机视角，供关闭气泡后恢复 */
export function captureCameraView(viewer) {
  if (!viewer?.camera) {
    return null;
  }

  const { position, pitch, heading, roll } = viewer.camera;

  return {
    destination: Cartesian3.clone(position),
    orientation: {
      heading: heading ?? 0,
      pitch: pitch ?? 0,
      roll: roll ?? 0,
    },
    viewMode: viewer.viewMode,
  };
}

/** 恢复到 captureCameraView 保存的视角 */
export function restoreCameraView(viewer, snapshot, options = {}) {
  const { duration = 1.2 } = options;

  if (!viewer?.camera || !snapshot?.destination) {
    return Promise.resolve();
  }

  if (snapshot.viewMode && snapshot.viewMode !== viewer.viewMode) {
    return Promise.resolve();
  }

  viewer.trackedEntity = undefined;
  viewer.camera.lookAtTransform(Matrix4.IDENTITY);

  if (duration <= 0) {
    viewer.camera.setView({
      destination: snapshot.destination,
      orientation: snapshot.orientation,
    });
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    viewer.camera.flyTo({
      destination: snapshot.destination,
      orientation: snapshot.orientation,
      duration,
      complete: () => resolve(),
      cancel: () => resolve(),
    });
  });
}

export function resolveEntityLngLat(entity) {
  if (!entity) {
    return null;
  }

  let position = entity.position?._value;
  if (!position && typeof entity.position?.getValue === 'function') {
    position = entity.position.getValue();
  }
  if (!position && entity._position?._value) {
    position = entity._position._value;
  }
  if (!position) {
    return null;
  }

  const cartographic = Cartographic.fromCartesian(position);
  return [
    CesiumMath.toDegrees(cartographic.longitude),
    CesiumMath.toDegrees(cartographic.latitude),
  ];
}

function parseLngLatPair(value) {
  if (value == null) {
    return null;
  }

  if (Array.isArray(value)) {
    if (value.length >= 2 && typeof value[0] === 'number' && typeof value[1] === 'number') {
      return [value[0], value[1]];
    }

    const nested = value[0];
    if (Array.isArray(nested) && nested.length >= 2) {
      return parseLngLatPair(nested);
    }
  }

  if (typeof value === 'string') {
    const parts = value
      .split(/[,;]/)
      .map((item) => Number(item.trim()))
      .filter((item) => Number.isFinite(item));

    if (parts.length >= 2) {
      return [parts[0], parts[1]];
    }
  }

  return null;
}

function resolveGeometryInfoLngLat(geometryInfo) {
  if (!geometryInfo) {
    return null;
  }

  return (
    parseLngLatPair(geometryInfo.lngLats) ||
    parseLngLatPair(geometryInfo.coordinates) ||
    parseLngLatPair(geometryInfo.center)
  );
}

/** 从点击要素 / 高亮要素 / 图层中解析 flyTo 目标坐标 */
export function resolveFlyTargetLngLat(viewer, layerEntity) {
  const clickLonLat = viewer?._clickObject?.lonLat;
  if (Array.isArray(clickLonLat) && clickLonLat.length >= 2) {
    const [lng, lat] = clickLonLat;
    if (Number.isFinite(lng) && Number.isFinite(lat)) {
      return [lng, lat];
    }
  }

  const highlightFeature = viewer?.layers?.highlightFeature ?? viewer?.popupRef;
  if (highlightFeature && typeof viewer?.getProperties === 'function') {
    const properties = viewer.getProperties(highlightFeature) || {};
    const fromGeometry = resolveGeometryInfoLngLat(properties.geometryInfo);
    if (fromGeometry) {
      return fromGeometry;
    }

    const fromLocation =
      resolveGeometryInfoLngLat(properties.installLocation) ||
      resolveGeometryInfoLngLat(properties.location);
    if (fromLocation) {
      return fromLocation;
    }

    const fromLngLat = parseLngLatPair(properties.lngLats) || parseLngLatPair(properties.lngLat);
    if (fromLngLat) {
      return fromLngLat;
    }
  }

  const fromHighlightEntity = resolveEntityLngLat(highlightFeature);
  if (fromHighlightEntity) {
    return fromHighlightEntity;
  }

  const entities = layerEntity?.entities?.values;
  if (entities?.length) {
    for (const entity of entities) {
      const lngLat = resolveEntityLngLat(entity);
      if (lngLat) {
        return lngLat;
      }
    }
  }

  return resolveEntityLngLat(layerEntity);
}

/** 飞行结束后按屏幕比例调整目标点垂直位置（正值下移，负值上移） */
export function shiftCameraForPointScreenOffset(viewer, lng, lat, screenOffsetRatio = 0.12) {
  if (
    !viewer?.scene ||
    !Number.isFinite(lng) ||
    !Number.isFinite(lat) ||
    !screenOffsetRatio
  ) {
    return;
  }

  const scene = viewer.scene;
  const canvas = scene.canvas;
  const target = Cartesian3.fromDegrees(lng, lat);
  const screenPos = SceneTransforms.wgs84ToWindowCoordinates(scene, target);
  if (!screenPos) {
    return;
  }

  const targetScreenY = canvas.clientHeight * (0.5 + screenOffsetRatio);
  const deltaY = screenPos.y - targetScreenY;
  if (Math.abs(deltaY) < 4) {
    return;
  }

  const center = new Cartesian2(canvas.clientWidth / 2, canvas.clientHeight / 2);
  const shifted = new Cartesian2(center.x, center.y + deltaY);
  const centerCart = viewer.camera.pickEllipsoid(center, scene.globe.ellipsoid);
  const shiftedCart = viewer.camera.pickEllipsoid(shifted, scene.globe.ellipsoid);
  if (!centerCart || !shiftedCart) {
    return;
  }

  const translation = Cartesian3.subtract(shiftedCart, centerCart, new Cartesian3());
  const distance = Cartesian3.magnitude(translation);
  if (distance <= 0) {
    return;
  }

  Cartesian3.normalize(translation, translation);
  viewer.camera.move(translation, distance);
}

/** @deprecated 使用 shiftCameraForPointScreenOffset */
export function shiftCameraToMovePointDown(viewer, lng, lat, screenOffsetRatio = 0.12) {
  shiftCameraForPointScreenOffset(viewer, lng, lat, screenOffsetRatio);
}

/** 点击设施 flyTo：保持高度，飞行后将设施点略偏下展示 */
export function flyToEntityWithScreenOffset(viewer, entity, options = {}) {
  const {
    height = 28000,
    pitch = -35,
    screenOffsetRatio = 0.12,
    duration = 2,
    heading,
  } = options;

  const flyOffset = new HeadingPitchRange(
    heading ?? viewer.camera.heading,
    CesiumMath.toRadians(pitch),
    height,
  );

  const lngLat = resolveFlyTargetLngLat(viewer, entity);
  if (!lngLat) {
    return viewer.flyTo(entity, {
      duration,
      offset: flyOffset,
    });
  }

  const [lng, lat] = lngLat;
  const center = Cartesian3.fromDegrees(lng, lat);

  return viewer.camera.flyToBoundingSphere(new BoundingSphere(center, 1), {
    offset: flyOffset,
    duration,
    complete: () => {
      shiftCameraToMovePointDown(viewer, lng, lat, screenOffsetRatio);
    },
  });
}
