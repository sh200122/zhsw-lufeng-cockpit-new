import React from 'react';
import { BarChart } from '@vtx/co';

const BAR_DATA = [
  { name: '2025-01', value: 95 },
  { name: '2025-04', value: 70 },
  { name: '2025-07', value: 140 },
  { name: '2025-10', value: 28 },
  { name: '2026-01', value: 92 },
  { name: '2026-04', value: 28 },
  { name: '2026-04', value: 28 },
  { name: '2026-04', value: 28 },
];

export default function () {
  return (
    <div
      style={{
        width: 426,
        height: 127,
        background: '#06162d',
        padding: 8,
      }}
    >
      <BarChart
        style={{ height: '100%' }}
        data={BAR_DATA}
        yAxisName="万吨"
        unit="万吨"
        yAxisMax={200}
        yAxisMin={0}
        capacityValue={150}
      />
    </div>
  );
}
