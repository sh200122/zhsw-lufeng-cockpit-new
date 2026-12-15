import React, { useEffect, useMemo, useState } from 'react';
import { Dom, useProps } from '@vtx/cs-map';
import { AREA_LABEL_HIDE_CAMERA_HEIGHT } from '../config';
import { resolveCameraHeight } from '../utils/cesiumHelpers';
import { normalizeAreaLabelPoints } from '../utils/areaLabel';
import AreaLabel from './AreaLabel';

function useAreaLabelsVisibleByCamera(maxVisibleHeight = AREA_LABEL_HIDE_CAMERA_HEIGHT) {
  const { map } = useProps();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!map?.camera || !map?.scene) {
      return undefined;
    }

    const syncVisible = () => {
      const height = resolveCameraHeight(map);
      setVisible(height < maxVisibleHeight);
    };

    syncVisible();
    map.camera.changed.addEventListener(syncVisible);
    map.scene.preRender.addEventListener(syncVisible);

    return () => {
      map.camera.changed.removeEventListener(syncVisible);
      map.scene.preRender.removeEventListener(syncVisible);
    };
  }, [map, maxVisibleHeight]);

  return visible;
}

export default function AreaLabels(props) {
  const {
    items = [],
    level = 1,
    show = true,
    accentColor,
    metricLabel = '上月漏损率',
    labelHideCameraHeight = AREA_LABEL_HIDE_CAMERA_HEIGHT,
    zIndex = 16,
  } = props;

  const cameraVisible = useAreaLabelsVisibleByCamera(labelHideCameraHeight);

  const points = useMemo(
    () => normalizeAreaLabelPoints(items, { level, metricLabel }),
    [items, level, metricLabel],
  );

  if (!show || !cameraVisible || !points.length) {
    return null;
  }

  return (
    <>
      {points.map((item) => (
        <Dom
          key={item.id}
          data={item.lngLat}
          positioning="center-center"
          avoid={false}
          style={{ zIndex }}
        >
          <AreaLabel
            title={item.name}
            metricLabel={item.metricLabel}
            metricValue={item.metricValue}
            accentColor={accentColor}
          />
        </Dom>
      ))}
    </>
  );
}
