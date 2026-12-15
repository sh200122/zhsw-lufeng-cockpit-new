import React from 'react';
import { FeatureLayer, useProps } from '@vtx/cs-map';
import { getVtxToken } from '@vtx/utils';
import { getName, getLabelField, getStyle } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import DevicePopupTemplate from './DevicePopupTemplate';
import DeviceValuesPopupTemplate from './DeviceValuesPopupTemplate';
import { wrapFeatureForOlStyle } from '../../utils/adaptFeature';
import {
  DEVICE_VALUES_API,
  buildDeviceValuesParams,
  filterDeviceValuesByDeviceType,
  filterDeviceValuesByStatus,
  isDeviceValuesApi,
  normalizeDeviceValuesList,
  resolveDeviceValuesIconColor,
  resolveDeviceValuesMonitorItemCode,
  resolveDeviceValuesStatusFilter,
  shouldUseDeviceValuesLayer,
} from '../../utils/deviceValues';
import {
  FACILITY_MAP_DOT_API,
  FACILITY_MAP_DOT_TOGGLE_TYPE_CODES,
  buildFacilityMapDotParams,
  isFacilityMapDotApi,
  normalizeFacilityMapDotList,
  resolveFacilityMapDotToggleKey,
} from '../../utils/facilityMapDot';

export default function DeviceLayer(props) {
  const {
    type = '2',
    code = '',
    url,
    method,
    params = {},
    afterGetData,
    styleOption = {},
    showModal,
    customButton,
    popup,
    filterFiled,
    config = {},
    toggleKey,
    facilityTypeCodes,
    ...otherProps
  } = props;

  const { map } = useProps();
  const id = props.id || String(code).toUpperCase();
  const name = props.name || getName(type, code);
  const labelField = props.labelField || getLabelField(type, code);
  const facilityMapDotToggleKey = resolveFacilityMapDotToggleKey({
    toggleKey,
    id,
    code,
    name,
  });
  const useFacilityMapDot =
    isFacilityMapDotApi(url) ||
    Boolean(FACILITY_MAP_DOT_TOGGLE_TYPE_CODES[facilityMapDotToggleKey]);
  const useDeviceValues =
    !useFacilityMapDot && (isDeviceValuesApi(url) || shouldUseDeviceValuesLayer({ code, url }));
  const deviceValuesMonitorItemCode = useDeviceValues
    ? resolveDeviceValuesMonitorItemCode(code, params)
    : undefined;
  const deviceValuesStatusFilter = useDeviceValues
    ? resolveDeviceValuesStatusFilter(id, name)
    : null;
  const resolvedUrl = useFacilityMapDot
    ? url || FACILITY_MAP_DOT_API
    : useDeviceValues
      ? url || DEVICE_VALUES_API
      : url || '/cloud/device/deviceMap/list';
  const resolvedMethod =
    method || (useFacilityMapDot ? 'post' : useDeviceValues ? 'get' : 'post');
  const resolvedParams = useFacilityMapDot
    ? buildFacilityMapDotParams(params, facilityMapDotToggleKey)
    : useDeviceValues
      ? buildDeviceValuesParams(code, { tenantId: getVtxToken('tenantId'), ...params })
      : { deviceTypeId: code, ...params };
  const resolvedAfterGetData = useFacilityMapDot
    ? (res) =>
        normalizeFacilityMapDotList(res, afterGetData, {
          toggleKey: facilityMapDotToggleKey,
          facilityTypeCodes,
          monitorItemCodes: params.monitorItemCodes,
          params,
        })
    : useDeviceValues
      ? (res) => {
          const normalized = normalizeDeviceValuesList(
            res,
            afterGetData,
            deviceValuesMonitorItemCode,
            code,
          );
          if (!normalized?.data) {
            return normalized;
          }

          let data = filterDeviceValuesByDeviceType(normalized.data, code);
          if (deviceValuesStatusFilter) {
            data = filterDeviceValuesByStatus(data, deviceValuesStatusFilter);
          }

          return {
            ...normalized,
            data,
          };
        }
      : afterGetData;
  const PopupTemplate =
    useDeviceValues || useFacilityMapDot ? DeviceValuesPopupTemplate : DevicePopupTemplate;
  const resolvedValueField = useFacilityMapDot ? 'facilityId' : 'id';

  return (
    <FeatureLayer
      url={resolvedUrl}
      method={resolvedMethod}
      params={resolvedParams}
      afterGetData={resolvedAfterGetData}
      style={(feature) => {
        const wrappedFeature = wrapFeatureForOlStyle(feature, map);
        const resolvedStyleOption =
          useDeviceValues || useFacilityMapDot
            ? {
                ...styleOption,
                color: resolveDeviceValuesIconColor(wrappedFeature.getProperties(), styleOption),
              }
            : styleOption;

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
      valueField={resolvedValueField}
      zIndex={60}
      id={id}
      template={(feature) => (
        <PopupTemplate
          {...(popup || {})}
          filterFiled={filterFiled}
          feature={feature}
          showModal={showModal}
          customButton={customButton}
        />
      )}
      {...otherProps}
    />
  );
}
