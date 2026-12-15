import React from 'react';
import { FeatureLayer, GroupLayer, ImageLayer } from '@vtx/ol-map';
import FacilityLayer from './FacilityLayer';
import DeviceLayer from '@vtx/ol-map-layer/lib/device-layer';
import WaterDrainPointLayer from '@vtx/ol-map-layer/lib/water-drain-point-layer';
import WaterSupplyPointLayer from '@vtx/ol-map-layer/lib/water-supply-point-layer';
import RawWaterPointLayer from '@vtx/ol-map-layer/lib/raw-water-point-layer';
import DivisionLayer from '@vtx/ol-map-layer/lib/division-layer';
import WaterDrainManholeLayer from '@vtx/ol-map-layer/lib/water-drain-manhole-layer';
import RainPointLayer from '@vtx/ol-map-layer/lib/rain-point-layer';
import RainManholeLayer from '@vtx/ol-map-layer/lib/rain-manhole-layer';
import SewagePointLayer from '@vtx/ol-map-layer/lib/sewage-point-layer';
import SewageManholeLayer from '@vtx/ol-map-layer/lib/sewage-manhole-layer';
import ConfluencePointLayer from '@vtx/ol-map-layer/lib/confluence-point-layer';
import ConfluenceManholeLayer from '@vtx/ol-map-layer/lib/confluence-manhole-layer';
import VideoLayer from '@vtx/ol-map-layer/lib/video-layer';
import IntelligentManhole from '@vtx/ol-map-layer/lib/intelligent-manhole';
import VideoFrequencyLayer from '@vtx/ol-map-layer/lib/video-frequency-layer';
import MonitorPointLayer from '@vtx/ol-map-layer/lib/monitor-point-layer';
import DrainageEntityLayer from '@vtx/ol-map-layer/lib/drainage-entity-layer';
import GroupDataLayer from '@vtx/ol-map-layer/lib/group-data-layer';
import {
  WaterDrainLineLayer,
  WaterSupplyLineLayer,
  RawWaterLineLayer,
  RainLineLayer,
  SewageLineLayer,
  ConfluenceLineLayer,
  IssueWaterSupplyLineLayer,
} from './createFlowLineLayer';

const COMPONENT = {
  FacilityLayer,
  DeviceLayer,
  WaterDrainPointLayer,
  WaterDrainLineLayer,
  WaterSupplyPointLayer,
  WaterSupplyLineLayer,
  RawWaterPointLayer,
  RawWaterLineLayer,
  DivisionLayer,
  WaterDrainManholeLayer,
  RainPointLayer,
  RainLineLayer,
  RainManholeLayer,
  SewagePointLayer,
  SewageLineLayer,
  SewageManholeLayer,
  ConfluencePointLayer,
  ConfluenceLineLayer,
  ConfluenceManholeLayer,
  VideoLayer,
  ImageLayer,
  CustomImageLayer: ImageLayer,
  FeatureLayer,
  CustomFeatureLayer: FeatureLayer,
  IssueWaterSupplyLineLayer,
  IntelligentManhole,
  VideoFrequencyLayer,
  MonitorPointLayer,
  DrainageEntityLayer,
  GroupDataLayer,
};

function ItemLayer(props) {
  const { type, ...otherProps } = props;
  const LayerComponent = COMPONENT[type];

  if (!LayerComponent) {
    return null;
  }

  return <LayerComponent {...otherProps} />;
}

function ItemGroupLayer(props) {
  const { name, id, children, _index, onClick } = props;

  return (
    <GroupLayer name={name} id={id}>
      {children?.length > 0 ? (
        <LayerTree data={children} _index={_index} onClick={onClick} />
      ) : null}
    </GroupLayer>
  );
}

function LayerTree(props) {
  const { data, _index, onClick } = props;

  if (!data?.length) {
    return null;
  }

  return data.map((item, index) => {
    const key = `${_index}_${index}`;

    if (item.children?.length > 0) {
      return <ItemGroupLayer key={key} {...item} _index={key} onClick={onClick} />;
    }

    return <ItemLayer key={key} {...item} _index={_index} onClick={onClick} />;
  });
}

export default function ConfigLayer(props) {
  const { data = [], onClick } = props;

  if (!data.length) {
    return null;
  }

  return <LayerTree data={data} _index="layer" onClick={onClick} />;
}
