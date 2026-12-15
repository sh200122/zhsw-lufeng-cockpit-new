import React, { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CSMap,
  mergeFacilityMapDotLayers,
  OverviewWaterVolume,
  WaterVolumeTrend,
} from '@vtx/se';

export const leftPlaceholder = <OverviewWaterVolume />;

const SLZT_ACTIVE_LAYERS = [
  'pipe','waterPlant','network','pumpStation','originalWaterPumpStation'
];

const trendPortalTarget = typeof document !== 'undefined' ? document.body : null;

export default function SLZT({ layerToggleContainer, detailModalContainer, onCreatedMap }) {
  const [selectedFacilityId, setSelectedFacilityId] = useState(null);

  const handleCreatedMap = useCallback((mapInstance) => {
    onCreatedMap?.(mapInstance);
  }, [onCreatedMap]);

  const trendPanel = selectedFacilityId ? (
    <div className="water-supply-dispatch-slzt-trend">
      <WaterVolumeTrend
        key={selectedFacilityId}
        facilityId={selectedFacilityId}
        onClose={() => setSelectedFacilityId(null)}
      />
    </div>
  ) : null;

  return (
    <div className="water-supply-dispatch-map water-supply-dispatch-slzt">
      <CSMap
        height="100%"
        width="100%"
        configPath="/DispatchCockpit"
        hidePopupTable
        processLayerConfig={mergeFacilityMapDotLayers}
        activeLayers={SLZT_ACTIVE_LAYERS}
        layerToggleContainer={layerToggleContainer}
        detailModalContainer={detailModalContainer}
        onCreatedMap={handleCreatedMap}
        layerToggleStyle={{
          left: '456px',
          bottom: '78px',
        }}
        fitViewScreenOffset={0}
        onFacilityClick={(facilityId) => {
          setSelectedFacilityId(facilityId);
        }}
      />
      {trendPanel && trendPortalTarget
        ? createPortal(trendPanel, trendPortalTarget)
        : trendPanel}
    </div>
  );
}
