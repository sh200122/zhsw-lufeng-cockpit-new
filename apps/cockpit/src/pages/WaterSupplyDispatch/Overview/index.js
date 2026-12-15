import { useState } from 'react';
import { Map, WaterSupplyStatistics } from '@vtx/se';
import { VerticalTabs } from '@vtx/ui';

export const leftPlaceholder = <WaterSupplyStatistics />;

const MAP_VIEW_TABS = [
  { key: 'schematic', label: '概化图', activeLayers: ['plant', 'mainControl'] },
  { key: 'network', label: '管网图', activeLayers: ['pipe', 'pressure'] },
];

export default function Overview({ layerToggleContainer, detailModalContainer }) {
  const [mapView, setMapView] = useState('schematic');
  const activeLayers =
    MAP_VIEW_TABS.find((item) => item.key === mapView)?.activeLayers ?? MAP_VIEW_TABS[0].activeLayers;

  return (
    <div className="water-supply-dispatch-map">
      <VerticalTabs
        className="water-supply-dispatch-map-tabs"
        items={MAP_VIEW_TABS.map(({ key, label }) => ({ key, label }))}
        value={mapView}
        onChange={setMapView}
      />
      <Map
        height="100%"
        width="100%"
        mapStyle="bmap-green"
        configPath="/DispatchCockpit"
        hidePopupTable
        activeLayers={activeLayers}
        layerToggleContainer={layerToggleContainer}
        detailModalContainer={detailModalContainer}
        layerToggleStyle={{
          left: '36px',
          bottom: '18px',
        }}
        layerControl={{
          show: false,
        }}
        fitViewScreenOffset={0}
      />
    </div>
  );
}
