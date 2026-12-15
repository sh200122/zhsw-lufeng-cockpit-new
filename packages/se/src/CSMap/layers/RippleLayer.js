import React, { useEffect } from 'react';
import { useProps } from '@vtx/cs-map';
import { Cartesian3, Color, CustomDataSource } from 'cesium';
import { RIPPLE_RADII } from '../config';

/**
 * Cesium 同心圆涟漪（对应 Figma 1073:3497）
 */
export default function RippleLayer(props) {
  const { points = [] } = props;
  const { map } = useProps();

  useEffect(() => {
    if (!map || !points.length) {
      return undefined;
    }

    const dataSource = new CustomDataSource();
    dataSource.key = 'LufengRippleLayer';
    dataSource.cancelPopup = true;

    points.forEach((point) => {
      const [lng, lat] = point.data || [];
      if (!lng || !lat) {
        return;
      }

      RIPPLE_RADII.forEach(({ radius, alpha }) => {
        dataSource.entities.add({
          position: Cartesian3.fromDegrees(lng, lat),
          ellipse: {
            semiMajorAxis: radius,
            semiMinorAxis: radius,
            material: Color.fromCssColorString('#4CB2FF').withAlpha(alpha),
            height: 0,
          },
        });
      });
    });

    map.dataSources.add(dataSource);

    return () => {
      map.dataSources.remove(dataSource);
    };
  }, [map, JSON.stringify(points)]);

  return null;
}
