import React, { useRef, useState } from 'react';
import { Map } from '@vtx/se';

export default function () {
  const mapRef = useRef(null);
  const [layerKeys, setLayerKeys] = useState([]);
  const [layerCount, setLayerCount] = useState(0);

  const createdMap = (map) => {
    mapRef.current = map;
  };

  return (
    <div
      style={{
        height: 720,
        width: 1920,
        background: '#06162d',
      }}
    >
      <Map
        createdMap={createdMap}
        height={720}
        width={1920}
        fitViewScreenOffset={0.38}
        layerControlStyle={{ top: 36, left: 48 }}
        legendStyle={{ right: 24, bottom: 18 }}
        hidePopupTable
        configPath="/PrecisionMarketing"
        onLayerConfigLoaded={({ layerConfig }) => {
          setLayerCount(layerConfig?.length || 0);
        }}
        layerControl={{
          onChange: (keys) => {
            setLayerKeys(keys);
          },
        }}
      />
    </div>
  );
}
