import React from 'react';
import { ImageLayer } from '@vtx/cs-map';
import { getName, getLabelField } from '@vtx/ol-map-layer/lib/_util/layerConfig';
import { getVtxToken } from '@vtx/utils';
import LayerPopupTemplate from './LayerPopupTemplate';

const WMS_VERSION = '1.1.0';

/** 与 @vtx/ol-map ImageLayer 对齐的 GeoServer WMS 默认参数 */
function getDefaultWmsParams() {
  return {
    VERSION: WMS_VERSION,
    viewparams: `tenantId:${getVtxToken('tenantId')}`,
  };
}

function normalizeWmsParams(params = {}) {
  const next = { ...params };
  const styles = next.STYLES ?? next.styles;

  if (styles != null) {
    next.STYLES = styles;
    delete next.styles;
  }

  return next;
}

export function createWmsLayer(defaultCode, defaultLayers, options = {}) {
  const { zIndex = 20, viewOnly = false, getViewParams } = options;

  return function WmsLayer(props) {
    const {
      type = '1',
      code = defaultCode,
      params = {},
      showModal,
      customButton,
      popup,
      ...otherProps
    } = props;

    const layerCode = String(code).toUpperCase();
    const wmsParams = {
      layers: defaultLayers,
      ...getDefaultWmsParams(),
      ...(getViewParams ? getViewParams() : {}),
      ...normalizeWmsParams(params),
      version: WMS_VERSION,
    };

    return (
      <ImageLayer
        url="/geoserver/zhsw/wms"
        params={wmsParams}
        geoserverParams={{ version: WMS_VERSION }}
        name={getName(type, layerCode)}
        labelField={getLabelField(type, layerCode)}
        zIndex={zIndex}
        id={layerCode}
        viewOnly={viewOnly}
        template={(feature) => (
          <LayerPopupTemplate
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

export const WaterSupplyPointLayer = createWmsLayer(
  'water_supply_point',
  'zhsw:zhsw_water_supply_point',
  { zIndex: 55 },
);

export const RawWaterPointLayer = createWmsLayer(
  'raw_water_point',
  'zhsw:zhsw_raw_water_point',
  { zIndex: 54 },
);

export const DivisionLayer = createWmsLayer('DivisionLayer', 'zhsw:zhsw_division', {
  zIndex: 10,
  viewOnly: true,
});
