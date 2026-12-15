import {
  CallbackProperty,
  Cartesian3,
  Color,
  CustomDataSource,
  ImageMaterialProperty,
  Math as CesiumMath,
} from 'cesium';
import circleBg from '../assets/circleBg.png';
import { DEFAULT_CENTER, LAYER_KEY, ROTATING_RING } from '../config';

const ringCache = new WeakMap();

function resolveRingCenter(center, bounds) {
  if (center?.length >= 2) {
    return [center[0], center[1]];
  }

  if (bounds?.length === 4) {
    const [west, south, east, north] = bounds;
    return [(west + east) / 2, (south + north) / 2];
  }

  return DEFAULT_CENTER;
}

function resolveRingRadius(bounds, radius) {
  if (radius) {
    return radius;
  }

  if (bounds?.length === 4) {
    const [west, south, east, north] = bounds;
    const latMid = (south + north) / 2;
    const latRad = CesiumMath.toRadians(latMid);
    const widthM = Math.abs(east - west) * 111320 * Math.cos(latRad);
    const heightM = Math.abs(north - south) * 110540;
    return (Math.max(widthM, heightM) / 2) * (ROTATING_RING.boundsScale ?? 0.85);
  }

  return ROTATING_RING.radius;
}

/**
 * 在 3D 地图底部添加旋转环（Cesium Ellipse + CallbackProperty）
 */
export function addRotatingRingLayer(viewer, options = {}) {
  if (!viewer || ringCache.has(viewer)) {
    return ringCache.get(viewer);
  }

  const ringOptions = {
    ...ROTATING_RING,
    ...options,
  };

  if (ringOptions.enabled === false) {
    return null;
  }

  const [lng, lat] = resolveRingCenter(ringOptions.center, ringOptions.bounds);
  const radius = resolveRingRadius(ringOptions.bounds, ringOptions.radius);
  const [r, g, b, a] = ringOptions.color;

  const dataSource = new CustomDataSource();
  dataSource.key = LAYER_KEY;
  dataSource.cancelPopup = true;

  let rotation = CesiumMath.toRadians(ringOptions.initialRotation ?? 30);

  function getRotationValue() {
    rotation += ringOptions.rotationSpeed ?? -0.005;
    return rotation;
  }

  dataSource.entities.add({
    position: Cartesian3.fromDegrees(lng, lat),
    ellipse: {
      semiMajorAxis: radius,
      semiMinorAxis: radius,
      rotation: new CallbackProperty(getRotationValue, false),
      stRotation: new CallbackProperty(getRotationValue, false),
      material: new ImageMaterialProperty({
        image: ringOptions.image || circleBg,
        color: new Color(r, g, b, a),
      }),
    },
  });

  viewer.dataSources.add(dataSource);
  ringCache.set(viewer, dataSource);
  return dataSource;
}

export function removeRotatingRingLayer(viewer) {
  if (!viewer) {
    return;
  }

  const dataSource = ringCache.get(viewer);
  if (dataSource) {
    viewer.dataSources.remove(dataSource);
    ringCache.delete(viewer);
  }
}
