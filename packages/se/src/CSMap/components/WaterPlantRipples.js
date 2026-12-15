import React, { useEffect, useRef } from 'react';
import { useProps } from '@vtx/cs-map';
import {
  CallbackProperty,
  Cartesian2,
  Cartesian3,
  Color,
  CustomDataSource,
  HeightReference,
  HorizontalOrigin,
  VerticalOrigin,
} from 'cesium';
import scCircle from '../assets/SCCircle.png';
import { collectWaterPlantPoints } from '../utils/waterPlant';

const RIPPLE_WAVES = 3;
const DURATION = 3;
const BASE_WIDTH = 180;
const BASE_HEIGHT = 104;
const SCALE_FROM = { x: 0.35, y: 0.2 };
const SCALE_TO = { x: 1.85, y: 0.85 };
const MAX_ALPHA = 0.85;
/** 屏幕像素偏移：x 向右，y 向上（负值向下） */
const PIXEL_OFFSET = [0, 0];
const EYE_OFFSET_Z = 80;

function getWaveProgress(waveIndex) {
  const elapsed = (performance.now() / 1000 - waveIndex) % DURATION;
  if (elapsed < 0) {
    return 0;
  }
  return Math.min(1, elapsed / DURATION);
}

function createRippleBillboard(waveIndex) {
  return {
    image: scCircle,
    width: new CallbackProperty(() => {
      const t = getWaveProgress(waveIndex);
      return BASE_WIDTH * (SCALE_FROM.x + (SCALE_TO.x - SCALE_FROM.x) * t);
    }, false),
    height: new CallbackProperty(() => {
      const t = getWaveProgress(waveIndex);
      return BASE_HEIGHT * (SCALE_FROM.y + (SCALE_TO.y - SCALE_FROM.y) * t);
    }, false),
    color: new CallbackProperty(() => {
      const t = getWaveProgress(waveIndex);
      return Color.WHITE.withAlpha(MAX_ALPHA * (1 - t));
    }, false),
    horizontalOrigin: HorizontalOrigin.CENTER,
    verticalOrigin: VerticalOrigin.CENTER,
    heightReference: HeightReference.CLAMP_TO_GROUND,
    pixelOffset: new Cartesian2(PIXEL_OFFSET[0], PIXEL_OFFSET[1]),
    eyeOffset: new Cartesian3(0, 0, EYE_OFFSET_Z),
    disableDepthTestDistance: 0,
  };
}

export default function WaterPlantRipples(props) {
  const { visible = true, points: pointsProp, layerConfigs } = props;
  const { map } = useProps();
  const dataSourceRef = useRef(null);

  useEffect(() => {
    if (!map || !visible) {
      return undefined;
    }

    const dataSource = new CustomDataSource();
    dataSource.key = 'LufengWaterPlantRippleLayer';
    dataSource.cancelPopup = true;
    dataSourceRef.current = dataSource;

    map.dataSources.add(dataSource);
    if (map.dataSources.lowerToBottom) {
      map.dataSources.lowerToBottom(dataSource);
    }

    const syncPoints = () => {
      const points = pointsProp || collectWaterPlantPoints(map, { layerConfigs });
      dataSource.entities.removeAll();

      points.forEach((point) => {
        const [lng, lat] = point.data || [];
        if (!lng || !lat) {
          return;
        }

        for (let waveIndex = 0; waveIndex < RIPPLE_WAVES; waveIndex += 1) {
          dataSource.entities.add({
            id: `water-plant-ripple-${point.id}-${waveIndex}`,
            position: Cartesian3.fromDegrees(lng, lat),
            billboard: createRippleBillboard(waveIndex),
          });
        }
      });
    };

    syncPoints();
    const delayedSync = window.setTimeout(syncPoints, 2000);
    const delayedSync2 = window.setTimeout(syncPoints, 5000);
    map.layers?.on?.('change', syncPoints);
    map.layers?.on?.('add', syncPoints);

    return () => {
      window.clearTimeout(delayedSync);
      window.clearTimeout(delayedSync2);
      map.layers?.off?.('change', syncPoints);
      map.layers?.off?.('add', syncPoints);
      map.dataSources.remove(dataSource);
      dataSourceRef.current = null;
    };
  }, [map, visible, pointsProp, layerConfigs]);

  return null;
}
