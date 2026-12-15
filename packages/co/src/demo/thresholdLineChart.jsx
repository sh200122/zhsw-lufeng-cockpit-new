import React from 'react';
import { ThresholdLineChart } from '@vtx/co';

const TREND_DATA = [
  { name: '03-01', value: 18 },
  { name: '03-02', value: 28 },
  { name: '03-03', value: 32 },
  { name: '03-04', value: 30 },
  { name: '03-05', value: 34 },
  { name: '03-06', value: 22 },
  { name: '03-07', value: 26 },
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
      <ThresholdLineChart
        style={{ height: '100%' }}
        data={TREND_DATA}
        yAxisName="吨"
        unit="吨"
        legend={['供水量', '阈值']}
        yAxisMax={40}
        yAxisMin={0}
        thresholdValue={35}
      />
    </div>
  );
}
