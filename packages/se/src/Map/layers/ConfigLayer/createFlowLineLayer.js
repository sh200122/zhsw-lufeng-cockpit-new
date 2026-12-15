import React, { useEffect, useMemo, useState } from 'react';
import { FlowLineLayer } from '@vtx/ol-map';
import { getVtxToken } from '@vtx/utils';
import { getName, getLabelField } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import Template from '@vtx/ol-map-layer/lib/facility-layer/Template';
import { fetchWfsFlowData } from '../../../utils/lineFlowData';

const DEFAULT_LINE_STYLE = {
  color: 'rgba(30,144,255, 1)',
  width: 3,
};

const DEFAULT_DOT_STYLE = {
  color: [255, 250, 250, 1],
  width: 3,
};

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
 * 将原 WMS 管线图层适配为 ol-map FlowLineLayer。
 */
export function createFlowLineLayer(defaults = {}) {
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
    lineStyle: defaultLineStyle = DEFAULT_LINE_STYLE,
    dotStyle: defaultDotStyle = DEFAULT_DOT_STYLE,
    templateFields,
  } = defaults;

  return function FlowLineLayerAdapter(props) {
    const {
      type = '1',
      code = defaultCode,
      params = {},
      showModal,
      customButton,
      popup,
      show = true,
      lineStyle,
      dotStyle,
      id,
      name,
      labelField,
      zIndex: zIndexProp,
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

    if (!ready) {
      return null;
    }

    return (
      <FlowLineLayer
        data={data}
        id={resolvedId}
        name={resolvedName}
        labelField={resolvedLabelField}
        zIndex={zIndexProp ?? zIndex}
        show={show}
        lineStyle={lineStyle || defaultLineStyle}
        dotStyle={dotStyle || defaultDotStyle}
        template={(feature) => (
          <Template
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

export const WaterSupplyLineLayer = createFlowLineLayer({
  defaultCode: 'water_supply_line',
  typeName: 'zhsw:zhsw_water_supply_line',
  zIndex: 20,
  resolveName: getName,
  resolveLabelField: getLabelField,
  lineStyle: { color: 'rgba(30,144,255, 1)', width: 3 },
});

export const RawWaterLineLayer = createFlowLineLayer({
  defaultCode: 'raw_water_line',
  typeName: 'zhsw:zhsw_raw_water_line',
  zIndex: 20,
  resolveName: getName,
  resolveLabelField: getLabelField,
  lineStyle: { color: 'rgba(0,191,255, 1)', width: 3 },
});

export const WaterDrainLineLayer = createFlowLineLayer({
  typeName: 'zhsw:zhsw_line',
  id: 'WaterDrainLineLayer',
  name: '排水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  lineStyle: { color: 'rgba(24,144,255, 1)', width: 3 },
});

export const RainLineLayer = createFlowLineLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type = 1' },
  id: 'RainLineLayer',
  name: '雨水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  lineStyle: { color: 'rgba(0,154,248, 1)', width: 3 },
});

export const SewageLineLayer = createFlowLineLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type= 2' },
  id: 'SewageLineLayer',
  name: '污水管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  lineStyle: { color: 'rgba(166,110,72, 1)', width: 3 },
});

export const ConfluenceLineLayer = createFlowLineLayer({
  typeName: 'zhsw:zhsw_line',
  defaultParams: { cql_filter: 'network_type= 3' },
  id: 'ConfluenceLineLayer',
  name: '合流管线',
  labelField: 'code',
  templateFields: DRAIN_TEMPLATE_FIELDS,
  lineStyle: { color: 'rgba(114,46,209, 1)', width: 3 },
});

export const IssueWaterSupplyLineLayer = createFlowLineLayer({
  defaultCode: 'issue_water_supply_line',
  typeName: 'zhsw:putianyiqi_line',
  zIndex: 21,
  id: 'ISSUE_WATER_SUPPLY_LINE',
  name: '一期供水管网',
  labelField: 'FNAME',
  lineStyle: { color: 'rgba(30,144,255, 1)', width: 3 },
});
