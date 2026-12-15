import React, { useMemo } from 'react';
import { Popup, useProps } from '@vtx/ol-map';

export const DEFAULT_BUSINESS_HALL_POPUP_FIELDS = [
  { label: '地址', key: 'address' },
  { label: '服务人口', key: 'servicePopulation' },
];

/** 支持 popup.fields 与 popup.detail.fields 两种配置写法 */
export function resolveBusinessHallPopupFields(popup = {}) {
  if (popup.fields?.length) {
    return popup.fields;
  }

  if (popup.detail?.fields?.length) {
    return popup.detail.fields;
  }

  return DEFAULT_BUSINESS_HALL_POPUP_FIELDS;
}

function formatPopupValue(value) {
  if (value == null || value === '') {
    return '-';
  }

  return String(value);
}

export default function BusinessHallPopupTemplate(props) {
  const {
    feature,
    showModal,
    customButton,
    footerList,
    detail,
    fields,
    column,
    gutter,
    width,
  } = props;
  const { map, showModal: ctxShowModal } = useProps();

  const properties = feature?.getProperties?.() || feature?.values_ || {};

  const contentList = useMemo(() => {
    const popupFields = resolveBusinessHallPopupFields({ fields, detail });

    return popupFields.map((item) => ({
      label: item.label || item.showName,
      value: formatPopupValue(properties[item.key]),
    }));
  }, [detail, fields, properties]);

  const handleDetailClick = () => {
    (showModal || ctxShowModal)?.(feature, map, '1');
  };

  const resolvedDetail = {
    show: !!(showModal || ctxShowModal || detail?.show),
    onClick: detail?.onClick || handleDetailClick,
    ...detail,
  };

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
