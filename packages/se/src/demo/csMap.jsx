import React from 'react';
import { CSMap, mergeFacilityMapDotLayers } from '@vtx/se';

export default function () {
  return (
    <div
      style={{
        width: 1920,
        height: 720,
        background: '#06162d',
      }}
    >
      <CSMap
        height={720}
        width={1920}
        configPath="/DispatchCockpit"
        hidePopupTable
        processLayerConfig={mergeFacilityMapDotLayers}
        // activeLayers={['plant', 'pressure', 'mainControl', 'pipe', 'pump']}
        // activeLayers={['pipe','waterPlant','pipeline','network','pumpStation','originalWaterPumpStation']}
        // activeLayers={['areaLevel3']}
        activeLayers={['plant', 'pressure', 'flowStation', 'waterQuality', 'pipe', 'pump', 'rawPumpStation']}
        fitViewScreenOffset={0.08}
        onFacilityClick={(facilityId, feature, map) => {
          console.log('选中设施:', facilityId);
          // 在这里做业务处理
        }}
      />
    </div>
  );
}
