import React from 'react';
import { BarChart } from '@vtx/co';

const BAR_DATA = [
  { name: '2025-01', value: 95 },
  { name: '2025-04', value: 70 },
  { name: '2025-07', value: 140 },
  { name: '2025-10', value: 28 },
  { name: '2026-01', value: 92 },
  { name: '2026-04', value: 68 },
];

const LOAD_RATE = [72, 65, 88, 45, 78, 62];
const SUPPLY_RATE = [85, 78, 92, 58, 86, 74];

export default function () {
  return (
    <div
      style={{
        width: 520,
        height: 220,
        background: '#06162d',
        padding: 8,
      }}
    >
      <BarChart
        style={{ height: '100%' }}
        data={BAR_DATA}
        legend={['取水量', '负荷率', '供水率']}
        yAxisName="万吨"
        yAxisNameRight="%"
        unit="万吨"
        rightUnit="%"
        yAxisMax={200}
        yAxisMin={0}
        rightYAxisMax={100}
        rightYAxisMin={0}
        color={['#009DFF']}
        lines={[
          {
            name: '负荷率',
            data: LOAD_RATE,
            color: '#53CB74',
            useRightYAxis: true,
          },
          {
            name: '供水率',
            data: SUPPLY_RATE,
            color: '#FFB737',
            useRightYAxis: true,
          },
        ]}
        gridLeft={4}
        gridRight={4}
        gridTop={6}
        gridBottom={2}
        barWidth={17}
        showLegend
      />
    </div>
  );
}
