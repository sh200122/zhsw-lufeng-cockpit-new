import React from 'react';
import { FeatureLayer } from '@vtx/cs-map';
import IYSJ from '@vtx/ol-map-layer/lib/assets/IYSJ.png';
import IWSJ from '@vtx/ol-map-layer/lib/assets/IWSJ.png';
import LayerPopupTemplate from './LayerPopupTemplate';

const ICON = {
  rainManholeMonitor: IYSJ,
  sewageManholeMonitor: IWSJ,
};

const PARAMS = {
  rainManholeMonitor: { codes: 'manhole', smallType: 1, type: 1 },
  sewageManholeMonitor: { codes: 'manhole', smallType: 2, type: 1 },
  riverMonitor: { codes: 'river', type: 1 },
  exhaustPortMonitor: { codes: 'outlet', type: 1 },
};

const NAMES = {
  rainManholeMonitor: '雨水窨井监测点',
  sewageManholeMonitor: '污水窨井监测点',
  riverMonitor: '河道监测点',
  exhaustPortMonitor: '排口监测点',
};

export default function MonitorPointLayer(props) {
  const {
    code = 'sewageManholeMonitor',
    params = {},
    styleOption = {},
    showModal,
    customButton,
    popup,
    ...otherProps
  } = props;

  const requestParams = { ...(PARAMS[code] || {}), ...params };
  const imgUrl = ICON[code];

  return (
    <FeatureLayer
      url="/cloud/zhsw-jcss/api/facility/getFacilityTreeParams"
      params={requestParams}
      style={(feature) => {
        if (imgUrl) {
          return {
            type: 'Marker',
            style: {
              image: imgUrl,
              scale: styleOption.scale ?? 0.8,
              anchor: styleOption.anchor ?? [0.5, 1],
              ...styleOption,
            },
          };
        }

        if (code === 'riverMonitor') {
          return {
            type: 'Polygon',
            style: {
              stroke: { color: '#2c91fc', opacity: 1, width: 1 },
              fill: { color: 'rgba(18,135,229,0.4)', opacity: 0.4 },
              ...styleOption,
            },
          };
        }

        return {
          type: 'Marker',
          style: {
            icon: 'RHPK',
            color: '#119FFB',
            ...styleOption,
          },
        };
      }}
      name={otherProps.name || NAMES[code] || '监测点'}
      labelField="name"
      valueField="id"
      zIndex={70}
      id={otherProps.id || code}
      template={(feature) => (
        <LayerPopupTemplate
          {...(popup || {})}
          feature={feature}
          showModal={showModal}
          customButton={customButton}
          valueField="id"
        />
      )}
      {...otherProps}
    />
  );
}
