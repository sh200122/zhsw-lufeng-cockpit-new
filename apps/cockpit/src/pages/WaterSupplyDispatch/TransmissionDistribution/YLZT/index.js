import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CSMap,
  HighFrequencyAnomalyLocation,
  OutletPressureTrend,
  OverviewStressPoints,
} from '@vtx/se';

export const leftPlaceholder = (
  <>
    <OverviewStressPoints />
    <HighFrequencyAnomalyLocation />
  </>
);

const trendPortalTarget = typeof document !== 'undefined' ? document.body : null;

export default function YLZT({ layerToggleContainer, detailModalContainer, onCreatedMap }) {
  const [selectedFacilityId, setSelectedFacilityId] = useState(null);

  const trendPanel = selectedFacilityId ? (
    <div className="water-supply-dispatch-ylzt-trend">
      <OutletPressureTrend
        key={selectedFacilityId}
        facilityId={selectedFacilityId}
        onClose={() => setSelectedFacilityId(null)}
      />
    </div>
  ) : null;

  return (
    <div className="water-supply-dispatch-map water-supply-dispatch-ylzt">
      <CSMap
        height="100%"
        width="100%"
        configPath="/DispatchCockpit"
        hidePopupTable
        activeLayers={['pressure']}
        layerToggleContainer={layerToggleContainer}
        detailModalContainer={detailModalContainer}
        onCreatedMap={onCreatedMap}
        layerToggleStyle={{
          display: 'none',
          left: '36px',
          bottom: '18px',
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
