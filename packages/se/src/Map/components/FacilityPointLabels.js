import React, { useEffect, useState } from 'react';
import { Dom, useProps } from '@vtx/ol-map';
import MapPointNameLabel from '../../CSMap/components/MapPointNameLabel';
import { collectFacilityPointLabels } from '../utils/collectFacilityPointLabels';

/** 标签锚点在图标 top-center，负值越大标签越靠上 */
const LABEL_OFFSET = [0, -44];

export default function FacilityPointLabels(props) {
  const { visible = true, points: pointsProp, layerConfigs, hiddenPointId, labelOffset = LABEL_OFFSET } = props;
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
      setPoints(collectFacilityPointLabels(map, { layerConfigs }));
    };

    syncPoints();
    const delayedSync = window.setTimeout(syncPoints, 2000);
    const delayedSync2 = window.setTimeout(syncPoints, 5000);
    const delayedSync3 = window.setTimeout(syncPoints, 8000);

    const sourceHandlers = [];
    const bindLayerSources = () => {
      sourceHandlers.forEach((unbind) => unbind());
      sourceHandlers.length = 0;

      const layers = map.layers?.getFeatureLayers?.() || [];
      layers.flat(Infinity).forEach((layer) => {
        if (!layer || typeof layer.getSource !== 'function') {
          return;
        }

        const source = layer.getSource();
        const rawSource = source?.source || source;
        if (!rawSource?.on) {
          return;
        }

        const handler = () => syncPoints();
        rawSource.on('change', handler);
        sourceHandlers.push(() => rawSource.un('change', handler));
      });
    };

    const handleLayersChange = () => {
      bindLayerSources();
      syncPoints();
    };

    map.layers?.on?.('change', handleLayersChange);
    map.layers?.on?.('add', handleLayersChange);

    bindLayerSources();
    const bindSourcesTimer = window.setTimeout(bindLayerSources, 1500);

    const view = map.getView?.();
    const handleViewChange = () => syncPoints();
    view?.on?.('change:center', handleViewChange);
    view?.on?.('change:resolution', handleViewChange);

    return () => {
      window.clearTimeout(delayedSync);
      window.clearTimeout(delayedSync2);
      window.clearTimeout(delayedSync3);
      window.clearTimeout(bindSourcesTimer);
      sourceHandlers.forEach((unbind) => unbind());
      map.layers?.off?.('change', handleLayersChange);
      map.layers?.off?.('add', handleLayersChange);
      view?.un?.('change:center', handleViewChange);
      view?.un?.('change:resolution', handleViewChange);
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
          offset={labelOffset}
          style={{ zIndex: 12 }}
        >
          <div className="se-map-point-name-overlay">
            <MapPointNameLabel
              title={item.name}
              variant={item.variant || 'alarm'}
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
