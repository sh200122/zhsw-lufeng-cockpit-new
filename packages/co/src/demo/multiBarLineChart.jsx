import React from 'react';
import MultiBarLineChart from '../MultiBarLineChart';
import './multiBarLineChart.less';

const data = [
  { name: '1', lastYearWater: 135, monthWater: 168, recoveryRate: 56, readingRate: 72 },
  { name: '2', lastYearWater: 152, monthWater: 185, recoveryRate: 61, readingRate: 75 },
  { name: '3', lastYearWater: 118, monthWater: 172, recoveryRate: 65, readingRate: 78 },
  { name: '4', lastYearWater: 145, monthWater: 194, recoveryRate: 68, readingRate: 80 },
  { name: '5', lastYearWater: 168, monthWater: 214, recoveryRate: 71, readingRate: 83 },
  { name: '6', lastYearWater: 180, monthWater: 226, recoveryRate: 74, readingRate: 86 },
  { name: '7', lastYearWater: 162, monthWater: 207, recoveryRate: 76, readingRate: 88 },
  { name: '8', lastYearWater: 175, monthWater: 219, recoveryRate: 78, readingRate: 89 },
  { name: '9', lastYearWater: 151, monthWater: 201, recoveryRate: 77, readingRate: 88 },
  { name: '10', lastYearWater: 166, monthWater: 212, recoveryRate: 79, readingRate: 90 },
  { name: '11', lastYearWater: 184, monthWater: 228, recoveryRate: 82, readingRate: 92 },
  { name: '12', lastYearWater: 196, monthWater: 238, recoveryRate: 85, readingRate: 94 },
];

const yAxisMax = Math.max(
  250,
  ...data.map((item) => Math.max(item.lastYearWater, item.monthWater)),
);
const rightYAxisMax = Math.max(
  100,
  ...data.map((item) => Math.max(item.recoveryRate, item.readingRate)),
);

export default function MultiBarLineChartDemo() {
  return (
    <div className="multi-bar-line-chart-demo">
      <MultiBarLineChart
        className="multi-bar-line-chart-demo-chart"
        data={data}
        bars={[
          {
            name: '\u53bb\u5e74\u540c\u671f\u552e\u6c34\u91cf',
            key: 'lastYearWater',
            color: '#7996ff',
          },
          { name: '\u6708\u552e\u6c34\u91cf', key: 'monthWater', color: '#1cc6ff' },
        ]}
        lines={[
          {
            name: '\u56de\u6536\u7387',
            key: 'recoveryRate',
            color: '#ffb737',
            yAxisIndex: 1,
            unit: '%',
          },
          {
            name: '\u6284\u89c1\u7387',
            key: 'readingRate',
            color: '#1fc678',
            yAxisIndex: 1,
            unit: '%',
          },
        ]}
        yAxisName="(\u4e2a)"
        yAxisNameRight="(%)"
        unit="\u4e2a"
        rightUnit="%"
        yAxisMin={0}
        yAxisMax={yAxisMax}
        rightYAxisMin={0}
        rightYAxisMax={rightYAxisMax}
        showLegend
      />
    </div>
  );
}
