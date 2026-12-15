import React, { useEffect, useMemo, useState } from 'react';
import { LineFlowLayer } from '@vtx/cs-map';
import { getVtxToken } from '@vtx/utils';
import { getName, getLabelField } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import { fetchWfsFlowData } from '../../../utils/lineFlowData';
import LayerPopupTemplate from './LayerPopupTemplate';

function withTenantViewparams(params = {}) {
  if (params.viewparams) {
    return params;
  }

  const tenantId = getVtxToken('tenantId');
  if (!tenantId) {
    return params;
  }

  return {
    ...params,
    viewparams: `tenantId:${tenantId}`,
  };
}

/**
 * 将原 WMS 管线图层适配为 cs-map LineFlowLayer。
 */
export function createLineFlowLayer(defaults = {}) {
  const {
    defaultCode,
    typeName,
    defaultParams = {},
    zIndex = 20,
    id: defaultId,
    name: defaultName,
    labelField: defaultLabelField = 'code',
    resolveName,
    resolveLabelField,
    fadeInColor = 'rgb(255, 255, 255)',
    fadeOutColor = 'rgb(16, 129, 255)',
    width = 3,
    speed = 0.005,
    templateFields,
  } = defaults;

  return function LineFlowLayerAdapter(props) {
    const {
      type = '1',
      code = defaultCode,
      params = {},
      showModal,
      customButton,
      popup,
      show = true,
      id,
      name,
      labelField,
      zIndex: zIndexProp,
      fadeInColor: fadeInColorProp,
      fadeOutColor: fadeOutColorProp,
      width: widthProp,
      speed: speedProp,
      ...otherProps
    } = props;

    const layerCode = code != null ? String(code).toUpperCase() : undefined;
    const resolvedId = id || defaultId || layerCode;
    const resolvedName =
      name ||
      defaultName ||
      (resolveName ? resolveName(type, layerCode) : getName(type, layerCode));
    const resolvedLabelField =
      labelField ||
      defaultLabelField ||
      (resolveLabelField
        ? resolveLabelField(type, layerCode)
        : layerCode
          ? getLabelField(type, layerCode)
          : 'code');

    const paramsSerialized = JSON.stringify(params || {});
    const requestKey = useMemo(
      () =>
        JSON.stringify(
          withTenantViewparams({
            ...defaultParams,
            ...JSON.parse(paramsSerialized),
          }),
        ),
      [paramsSerialized],
    );
    const requestParams = useMemo(() => JSON.parse(requestKey), [requestKey]);

    const [data, setData] = useState([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
      let cancelled = false;
      setReady(false);

      fetchWfsFlowData({ typeName, params: requestParams }).then((next) => {
        if (cancelled) {
          return;
        }
        setData(Array.isArray(next) ? next : []);
        setReady(true);
      });

      return () => {
        cancelled = true;
      };
    }, [typeName, requestKey]);

    if (!ready || show === false) {
      return null;
    }

    return (
      <LineFlowLayer
        data={data}
        id={resolvedId}
        name={resolvedName}
        labelField={resolvedLabelField}
        zIndex={zIndexProp ?? zIndex}
        show={show}
        fadeInColor={fadeInColorProp || fadeInColor}
        fadeOutColor={fadeOutColorProp || fadeOutColor}
        width={widthProp ?? width}
        speed={speedProp ?? speed}
        template={(feature) => (
          <LayerPopupTemplate
            {...(templateFields ? { fields: templateFields } : null)}
            {...(popup || {})}
            feature={feature}
            showModal={showModal}
            customButton={customButton}
          />
        )}
        {...otherProps}
      />
    );
  };
}

const DRAIN_TEMPLATE_FIELDS = [
  { label: '管道类别', key: 'facilityClassName' },
  { label: '管道长度(m)', key: 'lineLength' },
  { label: '管径(mm)', key: 'ds' },
  { label: '管道材质', key: 'lineTextureId' },
];

export const WaterSupplyLineLayer = createLineFlowLayer({
  defaultCode: 'water_supply_line',
  typeName: 'zhsw:zhsw_water_supply_line',
  zIndex: 20,
  resolveName: getName,
  resolveLabelField: getLabelField,
  fadeOutColor: 'rgb(16, 129, 255)',
});

export const RawWaterLineLayer = createLineFlowLayer({
  defaultCode: 'raw_water_line',
  typeName: 'zhsw:zhsw_raw_water_line',
  zIndex: 20,
  resolveName: getName,
  resolveLabelField: getLabelField,
  fadeOutColor: 'rgb(0, 191, 255)',
});

export const WaterDrainLineLayer = createLineFlowLayer({
  typeName: 'zhsw:zhsw_line',
  id: 'WaterDrainLineLayer',
  name: '排水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  fadeOutColor: 'rgb(24, 144, 255)',
});

export const RainLineLayer = createLineFlowLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type = 1' },
  id: 'RainLineLayer',
  name: '雨水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  fadeOutColor: 'rgb(0, 154, 248)',
});

export const SewageLineLayer = createLineFlowLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type= 2' },
  id: 'SewageLineLayer',
  name: '污水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  fadeOutColor: 'rgb(166, 110, 72)',
});

export const ConfluenceLineLayer = createLineFlowLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type= 3' },
  id: 'ConfluenceLineLayer',
  name: '合流管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  fadeOutColor: 'rgb(114, 46, 209)',
});

export const IssueWaterSupplyLineLayer = createLineFlowLayer({
  defaultCode: 'issue_water_supply_line',
  typeName: 'zhsw:putianyiqi_line',
  zIndex: 21,
  id: 'ISSUE_WATER_SUPPLY_LINE',
  name: '一期供水管网',
  labelField: 'FNAME',
  fadeOutColor: 'rgb(16, 129, 255)',
});
