import React from 'react';
import { MoreLineChart } from '@vtx/co';

const TREND_DATA = [
  [
    { name: '00:00', value: 45 },
    { name: '04:00', value: 92 },
    { name: '08:00', value: 78 },
    { name: '12:00', value: 55 },
    { name: '16:00', value: 68 },
    { name: '20:00', value: 82 },
    { name: '24:00', value: 60 },
  ],
  [
    { name: '00:00', value: 35 },
    { name: '04:00', value: 72 },
    { name: '08:00', value: 88 },
    { name: '12:00', value: 65 },
    { name: '16:00', value: 48 },
    { name: '20:00', value: 75 },
    { name: '24:00', value: 52 },
  ],
  [
    { name: '00:00', value: 55 },
    { name: '04:00', value: 62 },
    { name: '08:00', value: 68 },
    { name: '12:00', value: 75 },
    { name: '16:00', value: 58 },
    { name: '20:00', value: 65 },
    { name: '24:00', value: 42 },
  ],
  [
    { name: '00:00', value: 25 },
    { name: '04:00', value: 42 },
    { name: '08:00', value: 58 },
    { name: '12:00', value: 45 },
    { name: '16:00', value: 38 },
    { name: '20:00', value: 55 },
    { name: '24:00', value: 32 },
  ],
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
      <MoreLineChart
        style={{ height: '100%' }}
        data={TREND_DATA}
        legend={['昨日供水量', '今日供水量', '上周供水量', '预测供水量']}
        yAxisName="万吨"
        unit="万吨"
        color={['#438EF7', '#53CB74', '#E5922A', '#FD6865']}
        yAxisMax={100}
        yAxisMin={0}
      />
    </div>
  );
}
