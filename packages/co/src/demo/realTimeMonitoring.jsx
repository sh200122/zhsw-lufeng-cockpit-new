import React from 'react';
import { RealTimeMonitoring } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        background: '#06162d',
        padding: 24,
        width: 360,
      }}
    >
      <RealTimeMonitoring
        items={[
          { label: '进水瞬时流量', value: 156, unit: 'm³/h', theme: 'blue' },
          { label: '进水浊度', value: 32, unit: 'NTU', theme: 'green' },
          { label: '加药流量', value: 8, unit: 'L/h', theme: 'gold' },
        ]}
      />
    </div>
  );
}
