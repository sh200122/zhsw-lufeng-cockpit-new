import React from 'react';
import { ThresholdRangeLineChart } from '@vtx/co';

const TREND_DATA = [
  { name: '06-01', value: 22 },
  { name: '06-02', value: 25 },
  { name: '06-03', value: 28 },
  { name: '06-04', value: 24 },
  { name: '06-05', value: 35 },
  { name: '06-06', value: 30 },
  { name: '06-07', value: 28 },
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
      <ThresholdRangeLineChart
        style={{ height: '100%' }}
        data={TREND_DATA}
        unit="MPa"
        yAxisMax={40}
        yAxisMin={0}
        rangeMin={12}
        rangeMax={34}
        alarmValue={37}
      />
    </div>
  );
}
