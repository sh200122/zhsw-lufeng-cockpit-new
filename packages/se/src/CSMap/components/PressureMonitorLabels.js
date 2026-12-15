import React, { useEffect, useState } from 'react';
import { Dom, useProps } from '@vtx/cs-map';
import { collectPressureMonitorPoints } from '../utils/pressureMonitor';
import MapPointNameLabel from './MapPointNameLabel';

export default function PressureMonitorLabels(props) {
  const { visible = true, points: pointsProp, layerConfigs, hiddenPointId } = props;
  const { map } = useProps();
  const [points, setPoints] = useState(pointsProp || []);

  useEffect(() => {
    if (pointsProp) {
      setPoints(pointsProp);
      return undefined;
    }

    if (!map || !visible) {
      return undefined;
    }

    const syncPoints = () => {
      setPoints(collectPressureMonitorPoints(map, { layerConfigs }));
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
    };
  }, [map, visible, pointsProp, layerConfigs]);

  const visiblePoints = hiddenPointId
    ? points.filter((item) => item.id !== hiddenPointId)
    : points;

  if (!visible || !visiblePoints.length) {
    return null;
  }

  return (
    <>
      {visiblePoints.map((item) => (
        <Dom
          key={item.id}
          data={item.data}
          positioning="bottom-center"
          offset={[0, -44]}
          style={{ zIndex: 12 }}
        >
          <div className="se-cs-map-point-name-overlay">
            <MapPointNameLabel
              title={item.name}
              variant={item.variant || 'pressure'}
              accentColor={item.accentColor}
              pressure={item.pressure}
              unit={item.unit}
              pressurePrefix={item.pressurePrefix}
              showPressure={item.showPressure !== false}
            />
          </div>
        </Dom>
      ))}
    </>
  );
}
