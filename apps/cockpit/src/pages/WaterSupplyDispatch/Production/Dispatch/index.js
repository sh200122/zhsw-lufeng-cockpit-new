import React from 'react';
import { CSMap } from '@vtx/se';

export default function ProductionDispatch({
  layerToggleContainer,
  detailModalContainer,
  onCreatedMap,
}) {
  return (
    <div className="water-supply-dispatch-production-dispatch">
      <CSMap
        height="100%"
        width="100%"
        configPath="/DispatchCockpit"
        hidePopupTable
        activeLayers={['plant', 'pressure', 'flowStation', 'waterQuality', 'pipe', 'pump', 'rawPumpStation']}
        layerToggleContainer={layerToggleContainer}
        detailModalContainer={detailModalContainer}
        onCreatedMap={onCreatedMap}
        layerToggleStyle={{
          left: '452px',
          bottom: '30px',
        }}
        fitViewScreenOffset={0}
        showLabels={false}
      />
    </div>
  );
}
