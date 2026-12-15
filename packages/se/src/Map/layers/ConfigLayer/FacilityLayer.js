import React, { useEffect, useMemo, useState } from 'react';
import { FeatureLayer, useProps } from '@vtx/ol-map';
import { getVtxToken } from '@vtx/utils';
import { getName, getLabelField, getStyle } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import useSetLegend from '@vtx/ol-map-layer/lib/_util/useSetLegend';
import Template from '@vtx/ol-map-layer/lib/facility-layer/Template';
import BusinessHallPopupTemplate from '../../components/BusinessHallPopupTemplate';
import http from '../../../utils/request';
import {
  isMainControlFacilityApi,
  normalizeMainControlFacilityList,
} from '../../../CSMap/utils/mainControlFacility';
import {
  isBusinessHallFacilityApi,
  isBusinessHallLayerConfig,
  resolveBusinessHallAfterGetData,
} from '../../utils/businessHallFacility';
import { buildMarkerImageStyle } from '../../utils/resolveMarkerImage';
import { wrapFeatureForOlStyle } from '../../../CSMap/utils/adaptFeature';
import { resolveFacilityIconColor } from '../../../CSMap/utils/facilityIconColor';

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
    label,
    showLabel,
    normalizeBusinessHall,
    show,
    labelVariant,
    ...otherProps
  } = props;

  const { map } = useProps();
  const id = props.id || props.code || String(code).toUpperCase();
  const name = props.name || getName(type, code);
  const labelField = props.labelField || getLabelField(type, code);
  const useCustomApi = Boolean(url);
  const isMainControlApi = isMainControlFacilityApi(url);
  const isBusinessHallApi =
    normalizeBusinessHall ||
    isBusinessHallFacilityApi(url) ||
    isBusinessHallLayerConfig(props);
  const resolvedShowLabel = showLabel ?? styleOption?.showLabel ?? (isBusinessHallApi ? true : false);
  const useDomPointLabel = label === true || resolvedShowLabel === true;
  const requestParams = isMainControlApi
    ? { tenantId: getVtxToken('tenantId'), ...params }
    : useCustomApi
      ? params
      : { facilityTypeCode: code, ...params };
  const resolvedAfterGetData = useMemo(
    () =>
      isMainControlApi
        ? (res) => normalizeMainControlFacilityList(res, afterGetData)
        : resolveBusinessHallAfterGetData({
            url,
            normalizeBusinessHall: isBusinessHallApi,
            layerConfig: {
              id: props.id,
              key: props.key,
              name: props.name,
            },
            afterGetData,
          }),
    [
      isMainControlApi,
      isBusinessHallApi,
      url,
      afterGetData,
      props.id,
      props.key,
      props.name,
    ],
  );
  const requestParamsKey = useMemo(() => JSON.stringify(requestParams), [requestParams]);
  const resolvedValueField = props.valueField || (isBusinessHallApi ? 'id' : 'facilityId');
  const resolvedLabelField = isBusinessHallApi ? props.labelField || 'name' : labelField;
  const [businessHallData, setBusinessHallData] = useState(null);
  const [businessHallReady, setBusinessHallReady] = useState(!isBusinessHallApi);

  useEffect(() => {
    if (!isBusinessHallApi || !url) {
      return undefined;
    }

    let cancelled = false;
    setBusinessHallReady(false);
    const request =
      String(method || 'get').toUpperCase() === 'POST'
        ? http.post.bind(http)
        : http.get.bind(http);

    request(url, { body: requestParams })
      .then((res) => {
        if (cancelled) {
          return;
        }

        const normalized = resolvedAfterGetData(res);
        setBusinessHallData(Array.isArray(normalized?.data) ? normalized.data : []);
        setBusinessHallReady(true);
      })
      .catch(() => {
        if (!cancelled) {
          setBusinessHallData([]);
          setBusinessHallReady(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isBusinessHallApi, url, method, requestParamsKey, resolvedAfterGetData]);

  const featureStyle = useMemo(() => {
    return (feature) => {
      const wrappedFeature = wrapFeatureForOlStyle(feature, map);
      const featureProperties = wrappedFeature.getProperties();
      const statusColor = resolveFacilityIconColor(featureProperties, styleOption);
      const resolvedStyleOption = {
        ...styleOption,
        color: statusColor,
      };
      const markerImageStyle = buildMarkerImageStyle(resolvedStyleOption, featureProperties);

      return (
        markerImageStyle ||
        getStyle({
          type,
          typeCode: code,
          styleOption: resolvedStyleOption,
          feature: wrappedFeature,
          colorConfig: config.color,
          zoomConfig: config.zoom,
          map,
        })
      );
    };
  }, [styleOption, type, code, config.color, config.zoom, map]);

  useSetLegend({ id, ...props });

  if (isBusinessHallApi && !businessHallReady) {
    return null;
  }

  return (
    <FeatureLayer
      url={isBusinessHallApi ? undefined : url || '/cloud/zhsw-jcss/api/facility/list'}
      data={isBusinessHallApi ? businessHallData || [] : undefined}
      method={method || 'get'}
      params={isBusinessHallApi ? undefined : requestParams}
      afterGetData={isBusinessHallApi ? undefined : resolvedAfterGetData}
      style={featureStyle}
      name={name}
      label={useDomPointLabel ? false : label}
      showLabel={useDomPointLabel}
      labelVariant={labelVariant}
      labelField={resolvedLabelField}
      valueField={resolvedValueField}
      zIndex={50}
      id={id}
      template={(feature) =>
        isBusinessHallApi ? (
          <BusinessHallPopupTemplate
            {...(popup || {})}
            feature={feature}
            showModal={showModal}
            customButton={customButton}
          />
        ) : (
          <Template
            {...(popup || {})}
            feature={feature}
            showModal={showModal}
            valueField={resolvedValueField || valueField}
            customButton={customButton}
          />
        )
      }
      show={show}
      {...otherProps}
    />
  );
}
