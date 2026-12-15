import React, { useMemo } from 'react';
import { Popup, useProps } from '@vtx/cs-map';
import { MyEmpty } from '@vtx/ol-map-layer/lib/facility-layer/Template';
import { adaptFeature, getFeatureProperties } from '../../utils/adaptFeature';

export default function DeviceValuesPopupTemplate(props) {
  const { feature, showModal, customButton, footerList, detail, column, gutter, width } = props;
  const { map, showModal: ctxShowModal } = useProps();

  const properties = useMemo(() => getFeatureProperties(feature, map), [feature, map]);

  const contentList = useMemo(() => {
    const factors = properties.factorValues || [];
    const list = factors.map((factor) => ({
      label: `${factor.monitorItemName || factor.factorName || factor.name || ''}${
        factor.unit ? `(${factor.unit})` : ''
      }`,
      value: factor.formatValue ?? factor.value ?? '-',
      onAlarm: Boolean(factor.onAlarm),
    }));

    const time = factors[0]?.timeDesc || properties.date;
    if (time) {
      list.push({
        label: '数据采集时间',
        value: time,
        key: 'monitorTime',
      });
    }

    return list;
  }, [properties]);

  const handleDetailClick = () => {
    (showModal || ctxShowModal)?.(adaptFeature(feature, map), map, '2');
  };

  const resolvedDetail = {
    show: !!(showModal || ctxShowModal || detail?.show),
    onClick: detail?.onClick || handleDetailClick,
    ...detail,
  };

  if (!contentList.length) {
    return <MyEmpty />;
  }

  return (
    <Popup.Template
      contentList={contentList}
      footerList={footerList}
      detail={resolvedDetail}
      column={column}
      gutter={gutter}
      width={width}
    >
      {customButton ? <div className="device-layer-custom-btn">{customButton}</div> : null}
    </Popup.Template>
  );
}
