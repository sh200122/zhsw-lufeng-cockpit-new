import React from 'react';
import { FeatureLayer, useProps } from '@vtx/cs-map';
import { getVtxToken } from '@vtx/utils';
import { getName, getLabelField, getStyle } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import LayerPopupTemplate from './LayerPopupTemplate';
import { wrapFeatureForOlStyle } from '../../utils/adaptFeature';
import { resolveFacilityIconColor } from '../../utils/facilityIconColor';
import {
  isMainControlFacilityApi,
  normalizeMainControlFacilityList,
} from '../../utils/mainControlFacility';

export default function FacilityLayer(props) {
  const {
    type = '1',
    code = '',
    url,
    method,
    params = {},
    styleOption = {},
    showModal,
    valueField,
    customButton,
    popup,
    config = {},
    afterGetData,
    ...otherProps
  } = props;

  const { map } = useProps();
  const id = props.id || props.code || String(code).toUpperCase();
  const name = props.name || getName(type, code);
  const labelField = props.labelField || getLabelField(type, code);
  const useCustomApi = Boolean(url);
  const isMainControlApi = isMainControlFacilityApi(url);
  const requestParams = isMainControlApi
    ? { tenantId: getVtxToken('tenantId'), ...params }
    : useCustomApi
      ? params
      : { facilityTypeCode: code, ...params };
  const resolvedAfterGetData = isMainControlApi
    ? (res) => normalizeMainControlFacilityList(res, afterGetData)
    : afterGetData;

  return (
    <FeatureLayer
      url={url || '/cloud/zhsw-jcss/api/facility/list'}
      method={method || 'get'}
      params={requestParams}
      afterGetData={resolvedAfterGetData}
      style={(feature) => {
        const wrappedFeature = wrapFeatureForOlStyle(feature, map);
        const resolvedStyleOption = {
          ...styleOption,
          color: resolveFacilityIconColor(wrappedFeature.getProperties(), styleOption),
        };

        return getStyle({
          type,
          typeCode: code,
          styleOption: resolvedStyleOption,
          feature: wrappedFeature,
          colorConfig: config.color,
          zoomConfig: config.zoom,
          map,
        });
      }}
      name={name}
      labelField={labelField}
      valueField="facilityId"
      zIndex={50}
      id={id}
      template={(feature) => (
        <LayerPopupTemplate
          {...(popup || {})}
          feature={feature}
          showModal={showModal}
          valueField={valueField}
          customButton={customButton}
        />
      )}
      {...otherProps}
    />
  );
}
