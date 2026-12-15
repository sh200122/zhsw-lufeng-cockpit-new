import React from 'react';
import { FeatureLayer, GroupLayer, ImageLayer } from '@vtx/cs-map';
import FacilityLayer from './FacilityLayer';
import DeviceLayer from './DeviceLayer';
import MonitorPointLayer from './MonitorPointLayer';
import {
  DivisionLayer,
  RawWaterPointLayer,
  WaterSupplyPointLayer,
} from './createWmsLayer';
import {
  WaterSupplyLineLayer,
  RawWaterLineLayer,
  WaterDrainLineLayer,
  RainLineLayer,
  SewageLineLayer,
  ConfluenceLineLayer,
  IssueWaterSupplyLineLayer,
} from './createLineFlowLayer';

const COMPONENT = {
  FacilityLayer,
  /** 配置中心原水泵站/供水泵站常用 type，Cesium 侧复用 FacilityLayer */
  PumpStationLayer: FacilityLayer,
  DeviceLayer,
  MonitorPointLayer,
  WaterSupplyLineLayer,
  WaterSupplyPointLayer,
  RawWaterLineLayer,
  RawWaterPointLayer,
  WaterDrainLineLayer,
  RainLineLayer,
  SewageLineLayer,
  ConfluenceLineLayer,
  IssueWaterSupplyLineLayer,
  // DivisionLayer,
  ImageLayer,
  CustomImageLayer: ImageLayer,
  FeatureLayer,
  CustomFeatureLayer: FeatureLayer,
};

function ItemLayer(props) {
  const { type, showModal, ...otherProps } = props;
  const LayerComponent = COMPONENT[type];

  if (!LayerComponent) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`[CSMap] Unsupported layer type: ${type}`);
    }
    return null;
  }

  return <LayerComponent {...otherProps} showModal={showModal} />;
}

function ItemGroupLayer(props) {
  const { name, id, children, _index, onClick, showModal } = props;

  return (
    <GroupLayer name={name} id={id}>
      {children?.length > 0 ? (
        <LayerTree data={children} _index={_index} onClick={onClick} showModal={showModal} />
      ) : null}
    </GroupLayer>
  );
}

function LayerTree(props) {
  const { data, _index, onClick, showModal } = props;

  if (!data?.length) {
    return null;
  }

  return data.map((item, index) => {
    const key = `${_index}_${index}`;

    if (item.children?.length > 0) {
      return (
        <ItemGroupLayer key={key} {...item} _index={key} onClick={onClick} showModal={showModal} />
      );
    }

    return (
      <ItemLayer key={key} {...item} _index={_index} onClick={onClick} showModal={showModal} />
    );
  });
}

export default function ConfigLayer(props) {
  const { data = [], onClick, showModal } = props;

  if (!data.length) {
    return null;
  }

  return <LayerTree data={data} _index="layer" onClick={onClick} showModal={showModal} />;
}
