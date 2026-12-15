import React from 'react';
import { LeakageBarLineChart } from '@vtx/co';

export default function () {
  return (
    <div
      style={{
        width: 520,
        height: 200,
        background: '#06162d',
        padding: 8,
      }}
    >
      <LeakageBarLineChart
        style={{ height: '100%' }}
        barColors={['#FFB737', '#009DFF']}
        lineColor="#12FF7C"
      />
    </div>
  );
}
