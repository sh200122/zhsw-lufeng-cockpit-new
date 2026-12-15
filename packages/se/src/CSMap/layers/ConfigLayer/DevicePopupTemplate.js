import React from 'react';
import { useProps } from '@vtx/cs-map';
import { Template as DeviceTemplate } from '@vtx/ol-map-layer/lib/device-layer';
import { adaptFeature } from '../../utils/adaptFeature';

export default function DevicePopupTemplate(props) {
  const { feature, showModal, ...rest } = props;
  const { map, showModal: ctxShowModal } = useProps();

  return (
    <DeviceTemplate
      {...rest}
      feature={adaptFeature(feature, map)}
      showModal={showModal || ctxShowModal}
    />
  );
}
